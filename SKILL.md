---
name: prj-crisis-war-room-coordination
description: >-
  Use when: A major production outage, security breach, supply-chain halt, or PR/legal emergency requires immediate cross-functional response. Establishes Incident Command System (ICS) war-room structure, role separation, rapid triage cadences, and executive/customer comms during severe operational or business crises. Produces: War Room Role Roster (IC, Scribe, Ops Leads, Comms Lead) and Bridge Links. | Kích hoạt khi cần: Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp - Thiết lập cấu trúc phòng chiến lược theo hệ thống chỉ huy sự cố ICS, phân tách vai trò, nhịp xử lý nhanh và truyền thông tới lãnh đạo, khách hàng trong khủng hoảng nghiêm trọng..
---

# Coordinating Cross-Functional War Rooms During Major Business Crises (Điều phối War Room liên phòng ban khi xảy ra khủng hoảng doanh nghiệp)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-crisis-war-room-coordination`
> **VI Summary:** Thiết lập cấu trúc phòng chiến lược theo hệ thống chỉ huy sự cố ICS, phân tách vai trò, nhịp xử lý nhanh và truyền thông tới lãnh đạo, khách hàng trong khủng hoảng nghiêm trọng.

## 1. When to Use / Khi nào kích hoạt
- A major production outage, security breach, supply-chain halt, or PR/legal emergency requires immediate cross-functional response.
- Multiple teams are thrashing in overlapping Slack channels with no clear decision-maker or unified status.
- Executive leadership needs calm, hourly updates without interrupting the technical/ops responders fixing the issue.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Separate Command from Execution: the Incident Commander (IC) coordinates and unblocks; they never debug hands-on.
- Single Source of Truth: all facts, hypotheses, and decisions live in one pinned war-room timeline, not side DMs.
- Protect responder focus by routing all executive and customer updates through a dedicated Comms Lead.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Crisis Severity & Impact** | What is broken, customer/revenue blast radius, and severity tier (Sev-1/Sev-0). |
| **Responder Roster** | On-call leads from Engineering, Ops, Security, Legal, Support, and PR. |
| **Comms Channels** | Dedicated war-room bridge (video/voice), incident chat channel, and status page. |
| **Escalation Matrix** | Executive sponsors and external regulatory notification thresholds. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Role Separation Invariant: IC != Hands-On Debugger AND Comms Lead != IC.
- Update Cadence Rule: Sev-1/Crisis updates go out at fixed intervals (every 30-60 min) even if the update is 'Investigating hypothesis X, no change yet'.
- Fatigue Cap: maximum 6-hour continuous shift for IC or critical responders before mandatory handoff.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Having executives jump onto the technical bridge asking for root cause while engineers are trying to mitigate.
- [!] Letting 4 parallel Slack threads run uncoordinated, causing conflicting fixes to be deployed simultaneously.
- [!] Failing to assign a Scribe, making post-mortem timeline reconstruction nearly impossible.

### Verification Checklist
- [ ] War Room Role Roster (IC, Scribe, Ops Leads, Comms Lead) and Bridge Links.
- [ ] Live Incident Timeline & Action Tracker.
- [ ] Executive & Customer Status Update Templates with fixed cadence.
- [ ] Shift Handover Checklist and Post-Mortem scheduling confirmation.
