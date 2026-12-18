# Coordinating Cross-Functional War Rooms During Major Business Crises (Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-crisis-war-room-coordination` | **License:** MIT

- **EN:** Establishes Incident Command System (ICS) war-room structure, role separation, rapid triage cadences, and executive/customer comms during severe operational or business crises.
- **VI:** **Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp** - Thiết lập cấu trúc phòng chiến lược theo hệ thống chỉ huy sự cố ICS, phân tách vai trò, nhịp xử lý nhanh và truyền thông tới lãnh đạo, khách hàng trong khủng hoảng nghiêm trọng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Coordinating Cross-Functional War Rooms During Major Business Crises** (**Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- A major production outage, security breach, supply-chain halt, or PR/legal emergency requires immediate cross-functional response.
- Multiple teams are thrashing in overlapping Slack channels with no clear decision-maker or unified status.
- Executive leadership needs calm, hourly updates without interrupting the technical/ops responders fixing the issue.

**Sample Prompts (EN / VI):**
- *"Use `prj-crisis-war-room-coordination` to execute Coordinating Cross-Functional War Rooms During Major Business Crises for my current project."*
- *"Áp dụng skill `prj-crisis-war-room-coordination` (Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Coordinating Cross-Functional War Rooms During Major Business Crises."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Separate Command from Execution: the Incident Commander (IC) coordinates and unblocks; they never debug hands-on.
- Single Source of Truth: all facts, hypotheses, and decisions live in one pinned war-room timeline, not side DMs.
- Protect responder focus by routing all executive and customer updates through a dedicated Comms Lead.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Crisis Severity & Impact** | What is broken, customer/revenue blast radius, and severity tier (Sev-1/Sev-0). |
| **Responder Roster** | On-call leads from Engineering, Ops, Security, Legal, Support, and PR. |
| **Comms Channels** | Dedicated war-room bridge (video/voice), incident chat channel, and status page. |
| **Escalation Matrix** | Executive sponsors and external regulatory notification thresholds. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Crisis Severity & Impact": "<What is broken, customer/revenue blast radius, a>",
  "Responder Roster": "<On-call leads from Engineering, Ops, Security, L>",
  "Comms Channels": "<Dedicated war-room bridge (video/voice), inciden>",
  "Escalation Matrix": "<Executive sponsors and external regulatory notif>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Activate War Room and Assign ICS Roles
  - Appoint an Incident Commander (IC), a Scribe (timeline logger), Technical/Ops Leads, and a Comms Lead within 10 minutes.
  - Open one dedicated incident channel and one live bridge; redirect all side conversations there.

### Step 2: Establish Immediate Containment and Triage Cadence
  - Prioritize customer/business containment (mitigate blast radius) before root-cause deep dive.
  - Run crisp 15-30 minute status check-ins: Current State, Active Hypotheses, Next 15-Min Actions, and Blockers.

### Step 3: Manage Internal Executive and External Comms
  - Have the Comms Lead publish structured updates every 30-60 minutes using Facts Known, Customer Impact, Mitigation Status, and Next Update Time.
  - Shield hands-on responders from executive pings; route all leadership questions to the IC or Comms Lead.

### Step 4: Execute Handovers for Extended Crises
  - Rotate the IC and primary responders every 4-6 hours to prevent fatigue-induced errors.
  - Conduct a 10-minute structured verbal + written handover covering timeline, ruled-out causes, and active workstreams.

### Step 5: Declare Resolution and Launch Blameless Post-Mortem
  - Verify stability against objective health metrics before standing down the war room.
  - Schedule a blameless post-incident review within 48-72 hours while timeline memory is fresh.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Role Separation Invariant: IC != Hands-On Debugger AND Comms Lead != IC.
- Update Cadence Rule: Sev-1/Crisis updates go out at fixed intervals (every 30-60 min) even if the update is 'Investigating hypothesis X, no change yet'.
- Fatigue Cap: maximum 6-hour continuous shift for IC or critical responders before mandatory handoff.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Having executives jump onto the technical bridge asking for root cause while engineers are trying to mitigate.
- [!] Letting 4 parallel Slack threads run uncoordinated, causing conflicting fixes to be deployed simultaneously.
- [!] Failing to assign a Scribe, making post-mortem timeline reconstruction nearly impossible.

### Verification Checklist
- [ ] War Room Role Roster (IC, Scribe, Ops Leads, Comms Lead) and Bridge Links.
- [ ] Live Incident Timeline & Action Tracker.
- [ ] Executive & Customer Status Update Templates with fixed cadence.
- [ ] Shift Handover Checklist and Post-Mortem scheduling confirmation.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-crisis-war-room-coordination.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-crisis-war-room-coordination` (Windows) or `~/.gemini/config/plugins/prj-crisis-war-room-coordination` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-crisis-war-room-coordination/` into `.agents/skills/prj-crisis-war-room-coordination` or `.claude/skills/prj-crisis-war-room-coordination`.

### Repository Layout / Cấu trúc tệp
```text
prj-crisis-war-room-coordination/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-crisis-war-room-coordination/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
