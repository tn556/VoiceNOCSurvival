# 🎧 VoiceNOC Survival

**Live Demo:** https://voicenocsurvival.vercel.app/

A lightweight, browser-based **Core Voice / SIP / SBC & Legacy Fixed-Line NOC Troubleshooting Companion** that combines deterministic rule evaluation (**Tau-Prolog**) with client-side Markdown knowledge retrieval (**RAG**).

> **Public Demo & Safety Notice:** This is a personal, non-production knowledge-sharing project. It has **no live network or NMS/SBC access**, **no customer data**, and **no internal operational procedures**. Inputs are automatically scanned and masked for IP addresses and phone numbers. Any customer-impacting or physical/exchange action requires authorised operational approval and **Change Control**.

---

## ✨ Key Features

- **Hybrid Symbolic + Retrieval Pipeline (100% Client-Side):**
  - **Tau-Prolog Rule Engine (`rules/legacy_escalation.pl`):** Evaluates structured fault, line, service, test, and order parameters to recommend triage or escalation paths with an auditable rule trace.
  - **Markdown RAG (`kb/*.md`):** Parses domain runbooks by `##` headings, expands telecom synonyms (`SIP 503`, `Q.850 Cause 34/38`, `RTP/SDP`, `RFC 2833`, `PW/MPLS`, `MDF/NDT/NUT`), and retrieves relevant troubleshooting steps.
- **Interactive NOC Console:**
  - **Scenario Drills (L1–L3):** Practice incident triage across One-Way Audio, SIP 503 spikes, IVR DTMF mismatches, IDD prefix failures, and MPLS/Pseudo-wire outages with XP tracking.
  - **Emergency Cheat Sheets & Escalation Template:** Quick lookup chips and a masked escalation package generator.
  - **Bilingual UI:** Supports **繁體中文 / 廣東話** and **English**.
- **14-Parameter Legacy Fixed-Line Escalation Aid:** Structured decision support for `NDT`, `NUT`, `Jumper Disconnection`, and `PSTN/NGN` triage with evidence completeness scoring.
- **Built-in Demo Guardrails:** Automatic regex masking (`[MEDIA_IP]`, `[CUSTOMER_NUM]`) and explicit Change Control reminders.

---

## 🗂️ Repository Structure

```text
VoiceNOCSurvival/
├── index.html                  # UI, client-side masking, RAG retrieval, and Tau-Prolog runner
├── rules/
│   └── legacy_escalation.pl    # Declarative Prolog rules for legacy fixed-line escalation
├── kb/
│   ├── sip_cause_codes.md      # SIP response & Q.850 cause code triage
│   ├── one_way_audio.md        # RTP / SDP / NAT / SBC media path triage
│   ├── dtmf_ivr.md             # RFC 2833 / telephone-event & IVR digit triage
│   ├── idd_pw_trunk.md         # IDD prefixes, Pseudo-wire & trunk isolation
│   └── legacy_escalation.md    # Fixed-line escalation & evidence checklist
└── README.md
