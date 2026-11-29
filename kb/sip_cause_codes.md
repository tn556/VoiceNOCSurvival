---
id: kb-sip-cause-codes
title: SIP Response & Q.850 Cause Codes
tags: [sip, 503, 486, 401, 407, 408, q850, cause 34, cause 38, trunk]
---

## What It Usually Means
SIP status codes and Q.850 cause values indicate signaling outcomes across endpoints, session border controllers (SBCs), gateways, and carrier trunks. Common patterns include `SIP 503` (Service Unavailable), `Q.850 Cause 34` (No circuit/channel available), `Q.850 Cause 38` (Network out of order), `SIP 486` (Busy Here), and registration/auth codes (`401`, `407`, `403`, `408`).

## Immediate Triage & Check Steps
1. Confirm scope: single number/user, specific destination/prefix, single trunk, or widespread across multiple sites.
2. Check real-time trunk state, channel/session capacity, and active alarms.
3. Correlate timestamps with recent dial-plan, routing, firewall, or carrier maintenance windows.
4. Inspect masked SIP messages (`INVITE`, `183`, `200 OK`, `503`, `486`) and headers (`Reason`, `Retry-After`) without logging raw PII.

## What to Look For
- Spike in `SIP 503` or `Q.850 Cause 34` during peak hours or right after a routing change
- `Q.850 Cause 38` on specific outbound destinations or transit partners
- Isolated `SIP 486` on a busy line versus a sudden surge across unrelated destinations
