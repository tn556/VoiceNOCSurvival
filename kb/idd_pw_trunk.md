---
id: kb-idd-pw-trunk
title: IDD Destinations, Pseudo-Wire & Trunk Triage
tags: [idd, +44, +81, pw, pseudo-wire, trunk, mpls, bert, mdf, 國際]
---

## What It Usually Means
International Direct Dialing (IDD) failures often isolate to specific country prefixes, egress routes, or transit partners, while Pseudo-wire (PW) or trunk outages may stem from underlying transport alarms, framing/BERT errors, or physical/cross-connect faults.

## Immediate Triage & Check Steps
1. Confirm affected prefixes/destinations, trunk groups, sites, and exact outage start times.
2. Check correlated transport/tunnel alarms and recent maintenance or routing changes.
3. Isolate where the call or circuit fails across origin, egress/PW, transport, and downstream partner legs.
4. Prepare masked timestamps, call/circuit IDs, cause codes, and test results before escalating.

## What to Look For
- Failure limited to specific IDD prefixes (such as `+44` or `+81`) while local/domestic calls succeed
- Underlying transport or tunnel alarm occurring just before the PW or trunk goes down
- Bit Error Rate Test (BERT) or physical/cross-connect anomalies during approved checks
