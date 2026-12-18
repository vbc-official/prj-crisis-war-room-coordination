#!/usr/bin/env python3
"""Python runner and input validator for prj-crisis-war-room-coordination."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "442",
  "slug": "prj-crisis-war-room-coordination",
  "title": "Coordinating Cross-Functional War Rooms During Major Business Crises",
  "description": "Establishes Incident Command System (ICS) war-room structure, role separation, rapid triage cadences, and executive/customer comms during severe operational or business crises.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Crisis Severity & Impact",
      "detail": "What is broken, customer/revenue blast radius, and severity tier (Sev-1/Sev-0)."
    },
    {
      "field": "Responder Roster",
      "detail": "On-call leads from Engineering, Ops, Security, Legal, Support, and PR."
    },
    {
      "field": "Comms Channels",
      "detail": "Dedicated war-room bridge (video/voice), incident chat channel, and status page."
    },
    {
      "field": "Escalation Matrix",
      "detail": "Executive sponsors and external regulatory notification thresholds."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Activate War Room and Assign ICS Roles",
      "actions": [
        "Appoint an Incident Commander (IC), a Scribe (timeline logger), Technical/Ops Leads, and a Comms Lead within 10 minutes.",
        "Open one dedicated incident channel and one live bridge; redirect all side conversations there."
      ]
    },
    {
      "stepTitle": "Establish Immediate Containment and Triage Cadence",
      "actions": [
        "Prioritize customer/business containment (mitigate blast radius) before root-cause deep dive.",
        "Run crisp 15-30 minute status check-ins: Current State, Active Hypotheses, Next 15-Min Actions, and Blockers."
      ]
    },
    {
      "stepTitle": "Manage Internal Executive and External Comms",
      "actions": [
        "Have the Comms Lead publish structured updates every 30-60 minutes using Facts Known, Customer Impact, Mitigation Status, and Next Update Time.",
        "Shield hands-on responders from executive pings; route all leadership questions to the IC or Comms Lead."
      ]
    },
    {
      "stepTitle": "Execute Handovers for Extended Crises",
      "actions": [
        "Rotate the IC and primary responders every 4-6 hours to prevent fatigue-induced errors.",
        "Conduct a 10-minute structured verbal + written handover covering timeline, ruled-out causes, and active workstreams."
      ]
    },
    {
      "stepTitle": "Declare Resolution and Launch Blameless Post-Mortem",
      "actions": [
        "Verify stability against objective health metrics before standing down the war room.",
        "Schedule a blameless post-incident review within 48-72 hours while timeline memory is fresh."
      ]
    }
  ],
  "rules": [
    "Role Separation Invariant: IC != Hands-On Debugger AND Comms Lead != IC.",
    "Update Cadence Rule: Sev-1/Crisis updates go out at fixed intervals (every 30-60 min) even if the update is 'Investigating hypothesis X, no change yet'.",
    "Fatigue Cap: maximum 6-hour continuous shift for IC or critical responders before mandatory handoff."
  ],
  "pitfalls": [
    "Having executives jump onto the technical bridge asking for root cause while engineers are trying to mitigate.",
    "Letting 4 parallel Slack threads run uncoordinated, causing conflicting fixes to be deployed simultaneously.",
    "Failing to assign a Scribe, making post-mortem timeline reconstruction nearly impossible."
  ],
  "checklist": [
    "War Room Role Roster (IC, Scribe, Ops Leads, Comms Lead) and Bridge Links.",
    "Live Incident Timeline & Action Tracker.",
    "Executive & Customer Status Update Templates with fixed cadence.",
    "Shift Handover Checklist and Post-Mortem scheduling confirmation."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
