const state = {
  language: "zh",
  health: 100,
  xp: 0,
  solved: new Set(),
  scenario: "l1",
  scenarioStep: 0,
  scenarioFeedback: null,
  cheat: "503",
  preset: "mdf"
};

const translations = {
  zh: {
    "header.status": "SIMULATION MODE",
    "header.guide": "Guide",
    "hero.eyebrow": "PERSONAL VOICE OPERATIONS LAB",
    "hero.title": "夜更深，判斷要更清晰。",
    "hero.lede": "一個低壓、可重玩的 NOC 排障思維模擬器。由症狀開始，沿著 evidence chain 找到可以安全執行的下一步。",
    "hero.console.line1": "Ready for a safe triage run.",
    "hero.console.line2": "No live NMS access detected.",
    "hero.console.line3": "All actions are simulated.",
    "hero.console.footer": "LOCAL KNOWLEDGE / CHANGE CONTROL FIRST",
    "quick.kicker": "START HERE",
    "quick.title": "30 秒 Quick Start",
    "quick.subtitle": "唔使先讀 manual。揀一條最接近你而家需要嘅路。",
    "quick.note": "3 paths · 1 calm shift",
    "quick.card1.title": "想練排障思維？",
    "quick.card1.desc": "Practice Incident Triage",
    "quick.card2.title": "急住查 Error Code？",
    "quick.card2.desc": "Quick Error Lookup",
    "quick.card3.title": "唔知 Escalate 邊隊？",
    "quick.card3.desc": "Legacy Escalation Check",
    "sim.kicker": "NIGHT SHIFT / INCIDENT SIMULATOR",
    "sim.title": "由 clue 到 root cause。",
    "sim.subtitle": "三個 scenario，逐步建立 L1 → L3 的 triage muscle memory。",
    "sim.health": "SERVICE HEALTH",
    "sim.xp": "⚡ XP",
    "sim.solved": "SOLVED",
    "sim.level1": "BEGINNER",
    "sim.level2": "INTERMEDIATE",
    "sim.level3": "ADVANCED",
    "sim.intel.title": "SHIFT INTEL",
    "sim.intel.subtitle": "Context before action",
    "sim.intel.note": "Safe triage means confirm scope before touching a live component.",
    "cheat.kicker": "EMERGENCY CHEAT SHEET",
    "cheat.title": "先鎖定 scope，再追 code。",
    "cheat.subtitle": "高壓時只需要一張乾淨、可讀、唔會講太多嘢嘅 card。",
    "cheat.badge": "FAST LOOKUP / 7 PATTERNS",
    "esc.kicker": "LEGACY FIXED-LINE / ESCALATION CHECKER",
    "esc.title": "14 欄，將模糊變成 package。",
    "esc.subtitle": "先填 context，再由 deterministic rule 告訴你下一個合理 owner。",
    "esc.badge": "DETERMINISTIC RULES",
    "esc.presets.title": "Load Sample Case",
    "esc.presets.subtitle": "載入範例，睇 rule 點樣行。",
    "esc.presets.mdf": "MDF / Field Check",
    "esc.presets.desk": "Service Desk Translation",
    "esc.presets.provisioning": "Provisioning Review",
    "footer.disclaimer": "Personal knowledge-sharing & simulation project. No live network access; live operations require approved Change Control.",
    "guide.eyebrow": "ORIENTATION",
    "guide.title": "Welcome to the safe side of the shift.",
    "guide.b1": "這是一個個人 Voice Operations 知識分享與排障思維模擬器，唔會連接 live NMS。",
    "guide.b2": "三步開始：揀一個入口 → 讀 scope / clue → 選擇下一個安全動作。",
    "guide.b3": "想問開放式問題？去",
    "guide.b4": "這裡沒有 live NMS access；所有 live action 必須先經 approved Change Control。",
    "guide.done": "明白，開始 shift",
    "mission.step": "STEP",
    "mission.signal": "INCIDENT SIGNAL",
    "mission.select": "SELECT NEXT SAFE ACTION",
    "mission.next": "下一步",
    "mission.restart": "重設本關",
    "mission.resetShift": "重新值班 (恢復 100% Health)",
    "mission.complete": "Scenario complete",
    "mission.root": "ROOT CAUSE",
    "mission.sop": "SOP SUMMARY",
    "mission.xp": "+100 XP 已加入",
    "toast.risky": "風險動作：沒有 Change Control，先不要重啟或關閉 live component。Service Health -25%，請重選安全步驟。",
    "toast.critical": "Service Health 已歸零！建議按「重新值班」恢復狀態再繼續練習。",
    "toast.correct": "Good triage：這個 clue 已經縮窄了 root-cause path。",
    "toast.complete": "Scenario solved。下一個 scenario 已準備好。",
    "toast.copied": "Escalation Package 已複製到剪貼簿！",
    "mission.replay": "Replay scenario"
  },
  en: {
    "header.status": "SIMULATION MODE",
    "header.guide": "Guide",
    "hero.eyebrow": "PERSONAL VOICE OPERATIONS LAB",
    "hero.title": "The later the shift, the clearer the call.",
    "hero.lede": "A low-pressure, replayable NOC troubleshooting simulator. Start with the symptom, follow the evidence chain, and choose the safest next move.",
    "hero.console.line1": "Ready for a safe triage run.",
    "hero.console.line2": "No live NMS access detected.",
    "hero.console.line3": "All actions are simulated.",
    "hero.console.footer": "LOCAL KNOWLEDGE / CHANGE CONTROL FIRST",
    "quick.kicker": "START HERE",
    "quick.title": "30-Second Quick Start",
    "quick.subtitle": "Skip the manual. Pick the path closest to what you need right now.",
    "quick.note": "3 paths · 1 calm shift",
    "quick.card1.title": "Want to practise triage?",
    "quick.card1.desc": "Practice Incident Triage",
    "quick.card2.title": "Need an Error Code?",
    "quick.card2.desc": "Quick Error Lookup",
    "quick.card3.title": "Not sure who to escalate?",
    "quick.card3.desc": "Legacy Escalation Check",
    "sim.kicker": "NIGHT SHIFT / INCIDENT SIMULATOR",
    "sim.title": "From clue to root cause.",
    "sim.subtitle": "Three scenarios to build L1 → L3 triage muscle memory.",
    "sim.health": "SERVICE HEALTH",
    "sim.xp": "⚡ XP",
    "sim.solved": "SOLVED",
    "sim.level1": "BEGINNER",
    "sim.level2": "INTERMEDIATE",
    "sim.level3": "ADVANCED",
    "sim.intel.title": "SHIFT INTEL",
    "sim.intel.subtitle": "Context before action",
    "sim.intel.note": "Safe triage means confirm scope before touching a live component.",
    "cheat.kicker": "EMERGENCY CHEAT SHEET",
    "cheat.title": "Lock scope before chasing code.",
    "cheat.subtitle": "Under pressure, use one clean, readable card that does not over-explain.",
    "cheat.badge": "FAST LOOKUP / 7 PATTERNS",
    "esc.kicker": "LEGACY FIXED-LINE / ESCALATION CHECKER",
    "esc.title": "14 columns turn ambiguity into a package.",
    "esc.subtitle": "Fill in the context, then let deterministic rules point to the next reasonable owner.",
    "esc.badge": "DETERMINISTIC RULES",
    "esc.presets.title": "Load Sample Case",
    "esc.presets.subtitle": "Load a preset and see the rule path.",
    "esc.presets.mdf": "MDF / Field Check",
    "esc.presets.desk": "Service Desk Translation",
    "esc.presets.provisioning": "Provisioning Review",
    "footer.disclaimer": "Personal knowledge-sharing & simulation project. No live network access; live operations require approved Change Control.",
    "guide.eyebrow": "ORIENTATION",
    "guide.title": "Welcome to the safe side of the shift.",
    "guide.b1": "This is a personal Voice Operations knowledge-sharing and troubleshooting simulator. It never connects to a live NMS.",
    "guide.b2": "Three steps: pick an entry point → read the scope / clue → choose the safest next action.",
    "guide.b3": "For open-ended questions, visit",
    "guide.b4": "There is no live NMS access here; every live action requires approved Change Control.",
    "guide.done": "Got it, start the shift",
    "mission.step": "STEP",
    "mission.signal": "INCIDENT SIGNAL",
    "mission.select": "SELECT NEXT SAFE ACTION",
    "mission.next": "Next step",
    "mission.restart": "Reset level",
    "mission.resetShift": "Reset Shift (Restore 100% Health)",
    "mission.complete": "Scenario complete",
    "mission.root": "ROOT CAUSE",
    "mission.sop": "SOP SUMMARY",
    "mission.xp": "+100 XP added",
    "toast.risky": "Risky action: never restart or disable a live component without Change Control. Service Health -25%. Choose a safe step.",
    "toast.critical": "Service Health reached 0%! Click 'Reset Shift' to restore health and continue.",
    "toast.correct": "Good triage: this clue narrows the root-cause path.",
    "toast.complete": "Scenario solved. The next scenario is ready.",
    "toast.copied": "Escalation Package copied to clipboard!",
    "mission.replay": "Replay scenario"
  }
};

const scenarios = {
  l1: {
    level: "L1",
    time: "02:17",
    change: "Firewall / NAT",
    scope: "Single route",
    title: {
      zh: "One-Way Audio after firewall / NAT change",
      en: "One-Way Audio after a firewall / NAT change"
    },
    desc: {
      zh: "Inbound caller hears silence; agent can hear the caller. SBC RX RTP counter stays at 0.",
      en: "The inbound caller hears silence; the agent can hear the caller. SBC RX RTP stays at 0."
    },
    root: {
      zh: "Private IP leaked in SDP c= after the NAT change, so the return RTP path never reaches the SBC.",
      en: "A private IP leaked in SDP c= after the NAT change, so the return RTP path never reaches the SBC."
    },
    sop: {
      zh: "Confirm scope → inspect SDP c= and SBC RTP counters → validate the NAT / media profile → run a controlled test call.",
      en: "Confirm scope → inspect SDP c= and SBC RTP counters → validate the NAT / media profile → run a controlled test call."
    },
    steps: [
      {
        q: { zh: "第一個 scope check 應該睇咩？", en: "What is the first scope check?" },
        choices: [
          { text: { zh: "立即重啟 SBC，清走殘留 session", en: "Restart the SBC immediately to clear sessions" }, risky: true },
          { text: { zh: "比較受影響 call legs，確認係咪所有 outbound route 都一樣", en: "Compare affected call legs and confirm whether every outbound route behaves the same" }, correct: true },
          { text: { zh: "先要求所有 agents logout / login", en: "Ask all agents to log out and back in" } }
        ]
      },
      {
        q: { zh: "SBC RX RTP = 0，下一個最有價值嘅 evidence 係？", en: "With SBC RX RTP = 0, what is the highest-value next piece of evidence?" },
        choices: [
          { text: { zh: "檢查 SDP offer / answer 入面嘅 c= address", en: "Inspect the c= address in the SDP offer / answer" }, correct: true },
          { text: { zh: "刪除所有 SIP registration", en: "Delete all SIP registrations" } },
          { text: { zh: "直接將 codec lock 去 G.711", en: "Lock every codec to G.711 immediately" } }
        ]
      },
      {
        q: { zh: "已確認 SDP c= 出現 10.x private IP，安全修正係？", en: "SDP c= is confirmed as a 10.x private IP. What is the safe fix?" },
        choices: [
          { text: { zh: "套用已批准的 SBC NAT / media profile，再做 controlled test call", en: "Apply the approved SBC NAT / media profile, then run a controlled test call" }, correct: true },
          { text: { zh: "無 Change Control 直接 reboot SBC", en: "Reboot the SBC without Change Control" }, risky: true },
          { text: { zh: "叫 customer 改用另一部 handset", en: "Ask the customer to use another handset" } }
        ]
      }
    ]
  },
  l2: {
    level: "L2",
    time: "03:42",
    change: "Carrier interop",
    scope: "Mobile Carrier X",
    title: {
      zh: "IVR DTMF failure on Mobile Carrier X",
      en: "IVR DTMF failure on Mobile Carrier X"
    },
    desc: {
      zh: "Call connects, voice is clean, but IVR digits are ignored only on Carrier X mobile calls.",
      en: "Calls connect and voice is clean, but IVR digits are ignored only on Carrier X mobile calls."
    },
    root: {
      zh: "RFC 2833 / RTP events payload type mismatch：對端送 96，但 profile 期待 101。",
      en: "The RFC 2833 / RTP events payload type mismatches: the peer sends 96 while the profile expects 101."
    },
    sop: {
      zh: "Confirm carrier scope → capture SDP a=rtpmap / telephone-event → compare negotiated payload type → change interop profile with approval.",
      en: "Confirm carrier scope → capture SDP a=rtpmap / telephone-event → compare the negotiated payload type → change the interop profile with approval."
    },
    steps: [
      {
        q: { zh: "點解先鎖定 Carrier X，而唔係 IVR application？", en: "Why isolate Carrier X before blaming the IVR application?" },
        choices: [
          { text: { zh: "因為 voice clean，而且只有一個 carrier scope 受影響", en: "Because voice is clean and the impact is isolated to one carrier scope" }, correct: true },
          { text: { zh: "因為 IVR 永遠唔會出問題", en: "Because IVR systems never fail" } },
          { text: { zh: "先 restart IVR server 會最快", en: "Restarting the IVR server is always fastest" }, risky: true }
        ]
      },
      {
        q: { zh: "SIP / SDP capture 入面應該找哪一組 parameter？", en: "Which parameter pair matters in the SIP / SDP capture?" },
        choices: [
          { text: { zh: "Contact header 同 Max-Forwards", en: "Contact header and Max-Forwards" } },
          { text: { zh: "a=rtpmap:96 / 101 telephone-event payload type", en: "a=rtpmap:96 / 101 telephone-event payload type" }, correct: true },
          { text: { zh: "Via branch 同 CSeq", en: "Via branch and CSeq" } }
        ]
      },
      {
        q: { zh: "確認對端送 96，而 SBC profile 只收 101，下一步係？", en: "The peer sends 96 while the SBC profile only accepts 101. What is next?" },
        choices: [
          { text: { zh: "建立 / 套用 Carrier X interop mapping，先在 test route 驗證", en: "Apply the Carrier X interop mapping and validate it on a test route first" }, correct: true },
          { text: { zh: "禁用所有 RFC 2833，改靠 in-band", en: "Disable RFC 2833 everywhere and rely on in-band" } },
          { text: { zh: "不看 scope 直接重啟所有 IVR node", en: "Restart every IVR node without checking scope" }, risky: true }
        ]
      }
    ]
  },
  l3: {
    level: "L3",
    time: "08:55",
    change: "Peak traffic",
    scope: "Primary Trunk A",
    title: {
      zh: "Morning peak SIP 503 / Q.850 Cause 34 spike",
      en: "Morning peak SIP 503 / Q.850 Cause 34 spike"
    },
    desc: {
      zh: "503s climb during morning peak. Primary Trunk A is at 100%; overflow route priority is not taking traffic.",
      en: "503s climb during morning peak. Primary Trunk A is at 100%; the overflow route priority is not taking traffic."
    },
    root: {
      zh: "Primary Trunk A 滿載，而 overflow route priority misconfigured，導致 Cause 34 無法被正確疏導。",
      en: "Primary Trunk A is saturated and the overflow route priority is misconfigured, leaving Cause 34 traffic unshed."
    },
    sop: {
      zh: "Confirm scope / capacity → check Q.850 Cause 34 and trunk utilization → inspect overflow route priority → execute approved capacity / routing change.",
      en: "Confirm scope / capacity → check Q.850 Cause 34 and trunk utilization → inspect overflow route priority → execute the approved capacity / routing change."
    },
    steps: [
      {
        q: { zh: "503 spike 第一個要確認嘅 scope signal 係？", en: "What is the first scope signal to confirm during the 503 spike?" },
        choices: [
          { text: { zh: "確認所有 service 都重啟過", en: "Confirm whether every service has been restarted" }, risky: true },
          { text: { zh: "按 trunk / destination / time window 比較失敗分布", en: "Compare failures by trunk, destination, and time window" }, correct: true },
          { text: { zh: "先關閉 overflow route，避免更多變數", en: "Disable the overflow route to reduce variables" }, risky: true }
        ]
      },
      {
        q: { zh: "Cause 34 + Primary Trunk A 100%，最合理的 next evidence？", en: "Cause 34 + Primary Trunk A at 100%: what is the next best evidence?" },
        choices: [
          { text: { zh: "檢查 overflow route priority / capacity admission", en: "Inspect overflow route priority / capacity admission" }, correct: true },
          { text: { zh: "重寫所有 dial plan", en: "Rewrite every dial plan" } },
          { text: { zh: "只睇一個 customer 的 handset log", en: "Look at one customer's handset log only" } }
        ]
      },
      {
        q: { zh: "已確認 overflow priority = 90，比 backup route 更低優先，安全處理係？", en: "Overflow priority is 90 and ranks below the backup route. What is the safe response?" },
        choices: [
          { text: { zh: "按 approved Change Control 調整 priority，再逐步觀察", en: "Adjust priority under approved Change Control, then observe in stages" }, correct: true },
          { text: { zh: "直接 disable Primary Trunk A", en: "Disable Primary Trunk A immediately" }, risky: true },
          { text: { zh: "先忽略，等 peak 自然過去", en: "Ignore it and wait for peak traffic to pass" } }
        ]
      }
    ]
  }
};

const cheatSheets = {
  "503": {
    label: { zh: "SIP 503 / Q.850 Cause 34", en: "SIP 503 / Q.850 Cause 34" },
    title: { zh: "Service unavailable / no circuit available", en: "Service unavailable / no circuit available" },
    means: { zh: "通常代表 trunk、capacity 或 route admission 已經拒絕 call。Cause 34 常見於無可用 circuit。", en: "Usually means trunk, capacity, or route admission is refusing the call. Cause 34 commonly points to no circuit available." },
    triage: {
      zh: ["Step 1: Confirm Scope — 按 trunk、destination、time window 分組。", "查看 SIP response / Q.850 mapping，同時對照 trunk utilization。", "確認 overflow / alternate route 是否真的有接流量。"],
      en: ["Step 1: Confirm Scope — group by trunk, destination, and time window.", "Review the SIP response / Q.850 mapping alongside trunk utilization.", "Confirm whether overflow / alternate routes are actually taking traffic."]
    },
    look: { zh: "Capacity graph、route priority、SBC admission limit、最近的 Change Control。", en: "Capacity graphs, route priority, SBC admission limits, and the latest Change Control." }
  },
  "486": {
    label: { zh: "SIP 486", en: "SIP 486" },
    title: { zh: "Busy Here", en: "Busy Here" },
    means: { zh: "被叫 endpoint 表示忙碌或暫時不接受更多 session；未必是 network failure。", en: "The called endpoint is busy or temporarily not accepting another session; it is not automatically a network failure." },
    triage: {
      zh: ["Step 1: Confirm Scope — 單一 DN、hunt group，定係一批 endpoint？", "比較正常時段與 peak 時段的 response。", "檢查 call waiting、concurrency limit、hunt policy。"],
      en: ["Step 1: Confirm Scope — one DN, a hunt group, or a set of endpoints?", "Compare the response during normal and peak windows.", "Check call waiting, concurrency limits, and hunt policy."]
    },
    look: { zh: "Endpoint state、BLF、hunt group policy、parallel ringing 上限。", en: "Endpoint state, BLF, hunt group policy, and parallel ringing limits." }
  },
  "audio": {
    label: { zh: "One-Way Audio", en: "One-Way Audio" },
    title: { zh: "Signaling up; media path is asymmetric", en: "Signaling up; media path is asymmetric" },
    means: { zh: "SIP call setup 成功，但其中一邊 RTP 過唔到；常見於 NAT、firewall、SDP address。", en: "SIP setup succeeds, but RTP only passes in one direction; NAT, firewall, or SDP address is common." },
    triage: {
      zh: ["Step 1: Confirm Scope — 只係某一 carrier、route、site，定係全域？", "對照 SDP c= / o= address 與實際 media interface。", "查看 SBC TX / RX RTP counters，再做 controlled test call。"],
      en: ["Step 1: Confirm Scope — one carrier, route, site, or global?", "Compare SDP c= / o= address with the actual media interface.", "Check SBC TX / RX RTP counters, then run a controlled test call."]
    },
    look: { zh: "Private IP leak、symmetric RTP、media anchoring、UDP timeout。", en: "Private IP leaks, symmetric RTP, media anchoring, and UDP timeouts." }
  },
  "dtmf": {
    label: { zh: "DTMF Failure", en: "DTMF Failure" },
    title: { zh: "Digits are not negotiated or decoded", en: "Digits are not negotiated or decoded" },
    means: { zh: "Voice path 正常但 IVR 收唔到 digit；多數係 RFC 2833 / telephone-event negotiation mismatch。", en: "Voice is clean but IVR does not receive digits; an RFC 2833 / telephone-event negotiation mismatch is common." },
    triage: {
      zh: ["Step 1: Confirm Scope — 某 carrier、device、route，定係所有 IVR？", "capture SDP a=rtpmap，確認 telephone-event payload type。", "比對 SBC、carrier、IVR 對 payload type 的 expectation。"],
      en: ["Step 1: Confirm Scope — carrier, device, route, or every IVR?", "Capture SDP a=rtpmap and confirm the telephone-event payload type.", "Compare the payload-type expectation across SBC, carrier, and IVR."]
    },
    look: { zh: "96 vs 101、RFC 2833、in-band fallback、DTMF relay profile。", en: "96 vs 101, RFC 2833, in-band fallback, and DTMF relay profile." }
  },
  "drop": {
    label: { zh: "Mass Call Drop", en: "Mass Call Drop" },
    title: { zh: "Shared dependency or capacity event", en: "Shared dependency or capacity event" },
    means: { zh: "大量 active calls 同時掉線，先懷疑 shared trunk、SBC、transport 或 upstream event。", en: "A large set of active calls drops together; suspect a shared trunk, SBC, transport, or upstream event first." },
    triage: {
      zh: ["Step 1: Confirm Scope — 按時間戳、route、site 對齊 affected calls。", "確認 SIP BYE / transport reset / SBC alarm。", "對照最近 maintenance / Change Control window。"],
      en: ["Step 1: Confirm Scope — align affected calls by timestamp, route, and site.", "Check SIP BYE / transport reset / SBC alarms.", "Compare against the latest maintenance / Change Control window."]
    },
    look: { zh: "Common timestamp、SBC process、trunk flap、firewall session table。", en: "Common timestamp, SBC process, trunk flap, and firewall session table." }
  },
  "idd": {
    label: { zh: "IDD Failure", en: "IDD Failure" },
    title: { zh: "International route / policy mismatch", en: "International route / policy mismatch" },
    means: { zh: "IDD 失敗可能係 numbering normalization、route policy、carrier restriction 或 credit block。", en: "IDD failure can come from numbering normalization, route policy, carrier restrictions, or a credit block." },
    triage: {
      zh: ["Step 1: Confirm Scope — country code、destination prefix、customer segment。", "比對 dial plan normalization 同實際 outbound URI。", "查看 carrier response code、route block 與 account policy。"],
      en: ["Step 1: Confirm Scope — country code, destination prefix, and customer segment.", "Compare dial-plan normalization with the actual outbound URI.", "Review carrier response code, route block, and account policy."]
    },
    look: { zh: "+E.164 formatting、least-cost route、country block、carrier announcement。", en: "+E.164 formatting, least-cost route, country block, and carrier announcement." }
  },
  "pw": {
    label: { zh: "PW / Trunk Fault", en: "PW / Trunk Fault" },
    title: { zh: "Physical or bearer-layer fault", en: "Physical or bearer-layer fault" },
    means: { zh: "PW、E1、SIP trunk 或 transport bearer 可能有 physical / link / sync 問題。", en: "A PW, E1, SIP trunk, or transport bearer may have a physical, link, or sync issue." },
    triage: {
      zh: ["Step 1: Confirm Scope — 單一 line、port、MDF pair，定係整個 exchange？", "對照 alarm、LOS / LOF、sync、BERT / loop test。", "確認 field / MDF test ownership 與最近 provisioning。"],
      en: ["Step 1: Confirm Scope — one line, port, MDF pair, or the whole exchange?", "Check alarms, LOS / LOF, sync, and BERT / loop test.", "Confirm field / MDF ownership and recent provisioning activity."]
    },
    look: { zh: "MDF pair、cross-connect、BERT result、port admin state、PW status。", en: "MDF pair, cross-connect, BERT result, port admin state, and PW status." }
  }
};

const checkerFields = [
  ["symptom", "Symptom", "症狀", ["Dead line / no dial tone", "Intermittent noise", "Cannot receive calls", "Wrong feature / translation"]],
  ["service", "Service Type", "服務類型", ["PSTN voice", "ISDN / BRI", "Private wire (PW)", "Centrex / legacy feature"]],
  ["line", "Line Type", "線路類型", ["Copper pair", "E1 / T1", "SIP handoff", "Fibre / transport"]],
  ["switch", "Switch / Config Status", "Switch / Config 狀態", ["No change found", "Config mismatch suspected", "Port locked / alarmed", "Pending activation"]],
  ["mdf", "Physical / MDF Test Status", "Physical / MDF 測試", ["Pass / clear", "Open / high resistance", "No test yet", "BERT / loop fail"]],
  ["provisioning", "Recent Provisioning Activity", "近期 Provisioning", ["None", "New install", "Move / change", "Recent rollback"]],
  ["scope", "Scope", "影響範圍", ["Single line", "Multiple lines / pair", "Site / exchange", "Multi-site"]],
  ["impact", "Customer Impact", "Customer 影響", ["One customer", "Business critical", "Multiple customers", "Unknown"]],
  ["window", "Time Window", "時間模式", ["Always", "Since change", "Intermittent", "Peak / busy hour"]],
  ["bert", "BERT / Loop Test", "BERT / Loop Test", ["Not required", "Pending field test", "Pass", "Fail"]],
  ["alarm", "Alarm / Exchange Status", "Alarm / Exchange", ["Clear", "Local port alarm", "Exchange alarm", "Transport alarm"]],
  ["history", "Previous Fault History", "過往故障", ["None", "Same pair recurring", "Same site recurring", "Unknown"]],
  ["owner", "Initial Ticket Queue", "初步分派隊伍 (Initial Queue)", ["Service Desk", "Access / Field", "Provisioning", "Transport / Trunk"]],
  ["recommendation", "Priority / Action Hint", "初步處理優先級", ["Monitor / close", "MDF / Field", "Provisioning review", "Transport / Trunk"]]
];

const presets = {
  mdf: {
    symptom: "Dead line / no dial tone",
    service: "PSTN voice",
    line: "Copper pair",
    switch: "No change found",
    mdf: "Open / high resistance",
    provisioning: "None",
    scope: "Single line",
    impact: "One customer",
    window: "Always",
    bert: "Pending field test",
    alarm: "Clear",
    history: "Same pair recurring",
    owner: "Access / Field",
    recommendation: "MDF / Field"
  },
  desk: {
    symptom: "Wrong feature / translation",
    service: "Centrex / legacy feature",
    line: "Copper pair",
    switch: "Config mismatch suspected",
    mdf: "Pass / clear",
    provisioning: "None",
    scope: "Single line",
    impact: "One customer",
    window: "Always",
    bert: "Not required",
    alarm: "Clear",
    history: "None",
    owner: "Service Desk",
    recommendation: "Monitor / close"
  },
  provisioning: {
    symptom: "Cannot receive calls",
    service: "PSTN voice",
    line: "SIP handoff",
    switch: "Pending activation",
    mdf: "Pass / clear",
    provisioning: "Move / change",
    scope: "Multiple lines / pair",
    impact: "Business critical",
    window: "Since change",
    bert: "Pass",
    alarm: "Clear",
    history: "Unknown",
    owner: "Provisioning",
    recommendation: "Provisioning review"
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const text = (key) => translations[state.language][key] || key;
const localized = (obj) => obj[state.language] || obj.en;

function applyTranslations() {
  document.documentElement.lang = state.language === "zh" ? "zh-HK" : "en";
  $$("[data-i18n]").forEach((node) => {
    node.textContent = text(node.dataset.i18n);
  });
}

function renderStats() {
  $("#healthValue").textContent = `${state.health}%`;
  $("#xpValue").textContent = state.xp;
  $("#solvedValue").textContent = `${state.solved.size}/3`;
  $("#healthValue").style.color = state.health <= 50 ? "var(--red)" : "var(--amber)";
}

function renderMission() {
  const scenario = scenarios[state.scenario];
  const step = scenario.steps[state.scenarioStep];
  const completed = state.scenarioStep >= scenario.steps.length;
  const feedback = state.scenarioFeedback;
  $("#intelTime").textContent = scenario.time;
  $("#intelChange").textContent = scenario.change;
  $("#intelScope").textContent = scenario.scope;

  const track = scenario.steps
    .map((_, index) => `<span class="${index < state.scenarioStep ? "complete" : index === state.scenarioStep ? "active" : ""}"></span>`)
    .join("");

  let content = `
    <div class="mission-meta">
      <div class="mission-level">
        <b>${scenario.level}</b>
        <span>${state.language === "zh"
          ? (scenario.level === "L1" ? "BEGINNER / 入門" : scenario.level === "L2" ? "INTERMEDIATE / 中階" : "ADVANCED / 進階")
          : (scenario.level === "L1" ? "BEGINNER" : scenario.level === "L2" ? "INTERMEDIATE" : "ADVANCED")}</span>
      </div>
      <span class="mission-time">${scenario.time} · ${scenario.scope}</span>
    </div>
    <h3 class="mission-title">${localized(scenario.title)}</h3>
    <p class="mission-desc">${localized(scenario.desc)}</p>
    <div class="step-track" aria-label="Scenario progress">${track}</div>
  `;

  if (completed) {
    content += `
      <div class="feedback">
        <span class="feedback-symbol">OK</span>
        <p>${text("mission.complete")} — ${text("mission.xp")}</p>
      </div>
      <div class="result-card">
        <h4>${text("mission.root")}</h4>
        <p>${localized(scenario.root)}</p>
        <h4>${text("mission.sop")}</h4>
        <p class="result-sop">${localized(scenario.sop)}</p>
      </div>
      <div class="mission-actions">
        <button class="secondary-button" data-action="replay">${text("mission.replay")}</button>
        <button class="primary-button" data-action="next-scenario">${text("mission.next")}</button>
      </div>
    `;
  } else {
    content += `
      <div class="question-label">${text("mission.step")} ${state.scenarioStep + 1} / ${scenario.steps.length} · ${text("mission.signal")}</div>
      <p class="question-copy">${localized(step.q)}</p>
      <div class="question-label">${text("mission.select")}</div>
      <div class="choice-list">
        ${step.choices
          .map((choice, index) => `
            <button class="choice-button" type="button" data-choice="${index}">
              <span class="choice-key">0${index + 1}</span>
              <span class="choice-text">${localized(choice.text)}</span>
            </button>
          `)
          .join("")}
      </div>
    `;
    if (feedback) {
      content += `
        <div class="feedback ${feedback.type === "warning" ? "warning" : ""}">
          <span class="feedback-symbol">${feedback.type === "warning" ? "!" : "OK"}</span>
          <p>${feedback.message}</p>
        </div>
      `;
    }
    content += `<div class="mission-actions">`;
    if (feedback && feedback.continue) {
      content += `<button class="primary-button" data-action="continue">${text("mission.next")}</button>`;
    }
    content += `<button class="secondary-button" data-action="restart">${text("mission.restart")}</button>`;
    if (state.health === 0) {
      content += `<button class="secondary-button" style="border-color: var(--red); color: var(--red);" data-action="reset-shift">${text("mission.resetShift")}</button>`;
    }
    content += `</div>`;
  }

  $("#missionPanel").innerHTML = content;
}

function chooseScenario(id) {
  state.scenario = id;
  state.scenarioStep = 0;
  state.scenarioFeedback = null;
  $$(".scenario-tab").forEach((tab) => {
    const active = tab.dataset.scenario === id;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active);
  });
  renderMission();
}

function handleChoice(index) {
  const scenario = scenarios[state.scenario];
  const choice = scenario.steps[state.scenarioStep].choices[index];
  if (choice.risky) {
    state.health = Math.max(0, state.health - 25);
    state.scenarioFeedback = {
      type: "warning",
      message: text("toast.risky"),
      continue: false
    };
    showToast(state.health === 0 ? text("toast.critical") : text("toast.risky"));
  } else if (choice.correct) {
    state.scenarioFeedback = {
      type: "success",
      message: text("toast.correct"),
      continue: true
    };
    showToast(text("toast.correct"));
  } else {
    state.scenarioFeedback = {
      type: "warning",
      message: state.language === "zh"
        ? "呢個選擇未能縮窄 evidence chain。再讀一次 scope，同一個 step 可以重選。"
        : "This choice does not narrow the evidence chain. Re-read the scope and try this step again.",
      continue: false
    };
  }
  renderStats();
  renderMission();
}

function continueMission() {
  const scenario = scenarios[state.scenario];
  state.scenarioStep += 1;
  state.scenarioFeedback = null;
  if (state.scenarioStep >= scenario.steps.length && !state.solved.has(state.scenario)) {
    state.solved.add(state.scenario);
    state.xp += 100;
    showToast(text("toast.complete"));
  }
  renderStats();
  renderMission();
}

function restartMission() {
  state.scenarioStep = 0;
  state.scenarioFeedback = null;
  renderMission();
}

function resetShift() {
  state.health = 100;
  state.scenarioStep = 0;
  state.scenarioFeedback = null;
  renderStats();
  renderMission();
}

function nextScenario() {
  const ids = Object.keys(scenarios);
  chooseScenario(ids[(ids.indexOf(state.scenario) + 1) % ids.length]);
}

function renderCheatFilters() {
  $("#cheatFilters").innerHTML = Object.entries(cheatSheets)
    .map(([id, item]) => `<button type="button" class="filter-pill ${id === state.cheat ? "is-active" : ""}" data-cheat="${id}">${localized(item.label)}</button>`)
    .join("");
}

function renderCheatContent() {
  const item = cheatSheets[state.cheat];
  $("#cheatContent").innerHTML = `
    <article class="cheat-card">
      <div class="cheat-card-header">
        <div>
          <h3>${localized(item.title)}</h3>
          <p>${localized(item.label)}</p>
        </div>
        <span class="cheat-code">${state.cheat === "503" ? "503 / CAUSE 34" : localized(item.label).toUpperCase()}</span>
      </div>
      <div class="cheat-sections">
        <section class="cheat-section">
          <h4>WHAT IT USUALLY MEANS</h4>
          <p>${localized(item.means)}</p>
        </section>
        <section class="cheat-section">
          <h4>IMMEDIATE TRIAGE & CHECK STEPS (STEP 1: CONFIRM SCOPE)</h4>
          <ul>${localized(item.triage).map((line) => `<li>${line}</li>`).join("")}</ul>
        </section>
        <section class="cheat-section">
          <h4>WHAT TO LOOK FOR</h4>
          <p>${localized(item.look)}</p>
        </section>
      </div>
    </article>
  `;
}

function renderCheckerForm(values = presets[state.preset]) {
  $("#checkerForm").innerHTML = checkerFields
    .map(([id, en, zh, options]) => `
      <div class="field">
        <label for="field-${id}">
          <span>${state.language === "zh" ? zh : en}</span>
          <span>${String(checkerFields.findIndex((field) => field[0] === id) + 1).padStart(2, "0")}/14</span>
        </label>
        <select id="field-${id}" name="${id}">
          ${options.map((option) => `<option ${values[id] === option ? "selected" : ""}>${option}</option>`).join("")}
        </select>
      </div>
    `)
    .join("");

  $$("#checkerForm select").forEach((select) =>
    select.addEventListener("change", () => {
      state.preset = null;
      $$(".preset-button").forEach((button) => button.classList.remove("is-active"));
      renderReasoning(readCheckerValues());
    })
  );
  renderReasoning(values);
}

function readCheckerValues() {
  return Object.fromEntries(checkerFields.map(([id]) => [id, $(`#field-${id}`).value]));
}

function loadPreset(id) {
  state.preset = id;
  $$(".preset-button").forEach((button) => button.classList.toggle("is-active", button.dataset.preset === id));
  renderCheckerForm(presets[id]);
  showToast(state.language === "zh" ? "範例已載入，rule reasoning 已更新。" : "Preset loaded. Rule reasoning updated.");
}

let latestPackageSummary = "";

function renderReasoning(values) {
  let steps;
  let owner;
  let packageText;
  let tags;

  if (values.mdf === "Open / high resistance" || values.bert === "Fail" || values.alarm === "Local port alarm") {
    steps = state.language === "zh"
      ? ["Physical / MDF status 不是 clear，先保留 field evidence。", "Single line + recurring pair 將問題推向 access / MDF path。", "BERT / loop result 會決定是否需要進一步交換機檢查。"]
      : ["Physical / MDF status is not clear; preserve the field evidence first.", "Single line + recurring pair points to the access / MDF path.", "The BERT / loop result decides whether an exchange-side check is needed."];
    owner = "Access / Field → MDF / Field";
    packageText = state.language === "zh"
      ? "送出 line ID、MDF pair、BERT / loop result、recurrence history，同時附上 customer impact。"
      : "Send the line ID, MDF pair, BERT / loop result, recurrence history, and customer impact.";
    tags = ["MDF PAIR", "BERT / LOOP", "FIELD CHECK"];
  } else if (values.provisioning !== "None" || values.switch === "Pending activation" || values.recommendation === "Provisioning review") {
    steps = state.language === "zh"
      ? ["Recent provisioning activity / pending activation 提供 change correlation。", "Scope 超過一條 line，先確認 batch / move 是否完整。", "由 Provisioning review 對照 order、translation 同 activation state。"]
      : ["Recent provisioning activity / pending activation provides the change correlation.", "With more than one line in scope, confirm whether the batch / move is complete.", "Provisioning review should compare the order, translation, and activation state."];
    owner = "Provisioning → Service Desk";
    packageText = state.language === "zh"
      ? "送出 order / work item、affected line list、before / after translation、activation timestamp。"
      : "Send the order / work item, affected line list, before / after translation, and activation timestamp.";
    tags = ["ORDER ID", "LINE LIST", "TRANSLATION"];
  } else if (values.owner === "Transport / Trunk" || values.alarm === "Transport alarm" || values.service === "Private wire (PW)") {
    steps = state.language === "zh"
      ? ["Transport / PW service 將 bearer layer 放在 config 之前。", "先帶上 alarm、sync、port state 與時間窗口。", "避免未確認 scope 就重置 trunk / bearer。"]
      : ["Transport / PW service puts the bearer layer before configuration.", "Carry the alarm, sync, port state, and time window first.", "Avoid resetting a trunk / bearer before scope is confirmed."];
    owner = "Transport / Trunk → NOC";
    packageText = state.language === "zh"
      ? "送出 trunk / PW ID、alarm timestamp、sync / BERT evidence、affected scope。"
      : "Send the trunk / PW ID, alarm timestamp, sync / BERT evidence, and affected scope.";
    tags = ["PW / TRUNK ID", "ALARM", "SYNC"];
  } else {
    steps = state.language === "zh"
      ? ["MDF / BERT clear，先排除 physical fault。", "No recent change + single line 指向 translation / service-desk clarification。", "保留 customer-facing symptom，避免不必要的 field dispatch。"]
      : ["MDF / BERT is clear, so rule out the physical fault first.", "No recent change + single line points to translation / service-desk clarification.", "Keep the customer-facing symptom and avoid an unnecessary field dispatch."];
    owner = "Service Desk → Configuration";
    packageText = state.language === "zh"
      ? "送出 exact symptom、DN / feature、expected vs actual behavior、最近一次成功時間。"
      : "Send the exact symptom, DN / feature, expected vs actual behaviour, and last-known-good time.";
    tags = ["SYMPTOM", "DN / FEATURE", "LAST GOOD"];
  }

  latestPackageSummary = `[VoiceNOC Escalation Package]\nTarget Owner: ${owner}\nSymptom: ${values.symptom} | Service: ${values.service} (${values.line})\nScope: ${values.scope} | MDF: ${values.mdf} | BERT: ${values.bert}\nChecklist: ${packageText}`;

  $("#reasoningPanel").innerHTML = `
    <div class="reasoning-top">
      <h3>RULE REASONING</h3>
      <span class="reasoning-state">LIVE</span>
    </div>
    <p class="reasoning-lede">${state.language === "zh" ? "根據目前 14 欄輸入，這是最小風險的 deterministic path：" : "Based on the current 14-column input, this is the lowest-risk deterministic path:"}</p>
    <div class="rule-path">
      ${steps.map((step, i) => `<div class="rule-step"><span>0${i + 1}</span><p>${step}</p></div>`).join("")}
    </div>
    <div class="package-box">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:9px;">
        <h4 style="margin:0;">ESCALATION PACKAGE</h4>
        <button type="button" id="copyPackageBtn" class="secondary-button" style="padding:4px 9px; font-size:10px;">
          ${state.language === "zh" ? "Copy Package" : "Copy Package"}
        </button>
      </div>
      <p><strong>${owner}</strong><br />${packageText}</p>
      <div class="package-tags">${tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
    </div>
  `;

  const copyBtn = $("#copyPackageBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(latestPackageSummary).then(() => showToast(text("toast.copied")));
      } else {
        showToast(text("toast.copied"));
      }
    });
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function setLanguage(language) {
  state.language = language;
  applyTranslations();
  renderStats();
  renderMission();
  renderCheatFilters();
  renderCheatContent();
  renderCheckerForm(state.preset ? presets[state.preset] : readCheckerValues());
}

function bindEvents() {
  $("#langToggle").addEventListener("click", () => setLanguage(state.language === "zh" ? "en" : "zh"));
  $("#guideOpen").addEventListener("click", () => {
    $("#guideModal").hidden = false;
    $("#guideDone").focus();
  });
  const closeGuide = () => {
    $("#guideModal").hidden = true;
  };
  $("#guideClose").addEventListener("click", closeGuide);
  $("#guideDone").addEventListener("click", closeGuide);
  $("#guideModal").addEventListener("click", (event) => {
    if (event.target === $("#guideModal")) closeGuide();
  });
  $$(".scenario-tab").forEach((tab) => tab.addEventListener("click", () => chooseScenario(tab.dataset.scenario)));
  $("#missionPanel").addEventListener("click", (event) => {
    const choice = event.target.closest("[data-choice]");
    const action = event.target.closest("[data-action]");
    if (choice) handleChoice(Number(choice.dataset.choice));
    if (action?.dataset.action === "continue") continueMission();
    if (action?.dataset.action === "restart") restartMission();
    if (action?.dataset.action === "replay") restartMission();
    if (action?.dataset.action === "reset-shift") resetShift();
    if (action?.dataset.action === "next-scenario") nextScenario();
  });
  $("#cheatFilters").addEventListener("click", (event) => {
    const pill = event.target.closest("[data-cheat]");
    if (!pill) return;
    state.cheat = pill.dataset.cheat;
    renderCheatFilters();
    renderCheatContent();
  });
  $$(".preset-button").forEach((button) => button.addEventListener("click", () => loadPreset(button.dataset.preset)));
}

function init() {
  $("#year").textContent = new Date().getFullYear();
  applyTranslations();
  bindEvents();
  renderStats();
  renderMission();
  renderCheatFilters();
  renderCheatContent();
  renderCheckerForm(presets.mdf);
  $(".preset-button[data-preset='mdf']").classList.add("is-active");
}

document.addEventListener("DOMContentLoaded", init);
