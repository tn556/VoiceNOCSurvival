---
id: kb-rtp-one-way
title: One-Way Audio & Media Path Triage
tags: [one-way, one way, 單通, rtp, sdp, nat, sbc, firewall, codec]
---

## What It Usually Means
Call signaling (`INVITE` / `200 OK` / `ACK`) can succeed while Real-Time Transport Protocol (RTP) voice packets fail in one direction due to NAT/firewall blocking, Session Description Protocol (SDP) address/port mismatches, or SBC media handling issues.

## Immediate Triage & Check Steps
1. Confirm call direction (inbound vs. outbound) and scope (single call, single trunk, or site-wide).
2. Inspect masked SDP `c=` (connection IP) and `m=` (media port) fields in `200 OK` and `ACK`.
3. Check bidirectional RTP packet TX/RX counters on the SBC or media gateway.
4. Review recent firewall, NAT, SBC media-proxy, or codec/transcoding changes.

## What to Look For
- Private or unreachable IP address advertised inside SDP `c=`
- Unidirectional RTP counters (for example, outbound TX increments while inbound RX stays at zero)
- Correlation with a recent NAT, ACL, or SBC configuration change
