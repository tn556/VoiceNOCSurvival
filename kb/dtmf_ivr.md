---
id: kb-dtmf-ivr
title: DTMF & IVR Digit Triage
tags: [dtmf, rfc 2833, telephone-event, ivr, payload, codec, 按鍵]
---

## What It Usually Means
Voice audio may play clearly while interactive voice response (IVR) or application menus fail to recognize keypad digits due to mismatched Dual-Tone Multi-Frequency (DTMF) transport methods or `telephone-event` payload types across carrier, SBC, and IVR legs.

## Immediate Triage & Check Steps
1. Confirm whether digit failure affects a single carrier/trunk, specific IVR flow, or all incoming calls.
2. Check which DTMF method is negotiated or expected: `RFC 2833` / `telephone-event`, `SIP INFO`, or in-band audio tones.
3. Compare SDP `rtpmap` `telephone-event` payload types and clock rates on both sides of the call leg.
4. Check for recent codec or transcoding changes that could distort in-band tones.

## What to Look For
- Payload-type mismatch between inbound leg and IVR/application leg
- Narrowband codec compression or transcoding affecting in-band DTMF
- Issue isolated to one ingress carrier or partner
