#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="442"
SKILL_SLUG="prj-crisis-war-room-coordination"
REPO_URL="https://github.com/vbc-official/prj-crisis-war-room-coordination.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Crisis Severity & Impact" "What is broken, customer/revenue blast radius, and severity tier (Sev-1/Sev-0)."
  printf '  - %s: %s\n' "Responder Roster" "On-call leads from Engineering, Ops, Security, Legal, Support, and PR."
  printf '  - %s: %s\n' "Comms Channels" "Dedicated war-room bridge (video/voice), incident chat channel, and status page."
  printf '  - %s: %s\n' "Escalation Matrix" "Executive sponsors and external regulatory notification thresholds."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] War Room Role Roster (IC, Scribe, Ops Leads, Comms Lead) and Bridge Links."
  printf '%s\n' "2. [ ] Live Incident Timeline & Action Tracker."
  printf '%s\n' "3. [ ] Executive & Customer Status Update Templates with fixed cadence."
  printf '%s\n' "4. [ ] Shift Handover Checklist and Post-Mortem scheduling confirmation."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
