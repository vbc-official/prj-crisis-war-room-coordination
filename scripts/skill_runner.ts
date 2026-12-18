import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
