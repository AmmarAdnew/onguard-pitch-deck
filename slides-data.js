// OnGuard EDI-Ethiopia Pitch Deck — Editable Content, Speaker Notes & Q&A
// Tip: You can customize any text in Speaker Notes or Arch Steps right here.

window.ONGUARD_DATA = {
  // Slide metadata used by HUD & Overview Grid
  slides: [
    { id: 1, section: 'Opening', title: 'Always Watching. Built in Ethiopia.', theme: 'obsidian', seconds: 25 },
    { id: 2, section: 'The Hook', title: '24/7 Attack Surface vs 9–5 Office', theme: 'light', seconds: 35 },
    { id: 3, section: 'Problem', title: 'Four Real Barriers in Ethiopia', theme: 'light', seconds: 35 },
    { id: 4, section: 'Why Now', title: 'July 21, 2027 Compliance Deadline', theme: 'navy', seconds: 45 },
    { id: 5, section: 'Strategy', title: 'The Sharpened Wedge', theme: 'light', seconds: 40 },
    { id: 6, section: 'Architecture', title: 'Non-Intrusive Pipeline', theme: 'navy', seconds: 45 },
    { id: 7, section: 'Product', title: 'Live Dual-Portal Prototype', theme: 'light', seconds: 45 },
    { id: 8, section: 'Experience', title: 'Telegram Alerts & Monthly PDF', theme: 'slate', seconds: 35 },
    { id: 9, section: 'Go-To-Market', title: 'Phased Beachhead & INSA Track', theme: 'navy', seconds: 35 },
    { id: 10, section: 'Competition', title: 'Positioning & Honest Moat', theme: 'light', seconds: 40 },
    { id: 11, section: 'Business Model', title: 'ETB Pricing & Break-Even Model', theme: 'light', seconds: 45 },
    { id: 12, section: 'Risks', title: 'Hard Truths & Mitigations', theme: 'navy', seconds: 45 },
    { id: 13, section: 'Roadmap', title: 'Honest Stage & 90-Day Sprint', theme: 'light', seconds: 35 },
    { id: 14, section: 'Team & Impact', title: 'Founders & National Impact', theme: 'slate', seconds: 35 },
    { id: 15, section: 'The Ask', title: 'Partnering with EDI-Ethiopia', theme: 'obsidian', seconds: 35 }
  ],

  // Slide 06 interactive architecture stages
  archSteps: [
    {
      num: '01',
      short: 'Authorize',
      title: 'Written Permission + DNS Ownership Check',
      desc: 'Before OnGuard scans a single domain, the customer signs digital authorization and proves ownership via a unique DNS TXT record or verified email challenge — preventing unauthorized probing or accidental third-party targets.',
      specs: ['DNS TXT Verification', 'Signed Scope Authorization', 'Manual Analyst Approval'],
      safeguardLabel: 'Legal Liability Control',
      safeguard: 'Zero unverified scanning. Every monitored asset transitions from Pending Verification → Approved only after ownership proof.'
    },
    {
      num: '02',
      short: 'Monitor',
      title: 'Non-Intrusive External Attack-Surface Engine',
      desc: 'Automated scheduled probes (5m–60m intervals) inspect only internet-facing posture: uptime/availability, TLS certificate expiry, HTTP security headers, exposed admin ports, and DNS/email spoofing records (SPF/DKIM/DMARC).',
      specs: ['No Endpoint Agents', 'Read-Only Checks', 'Ethiopia-Hosted Node Roadmap'],
      safeguardLabel: 'Zero Operational Disruption',
      safeguard: 'Built to monitor without crashing portals. Aggressive pentesting stays strictly outside Phase 1 automated scans.'
    },
    {
      num: '03',
      short: 'Triage',
      title: 'Severity Scoring & False-Positive Filtering',
      desc: 'Raw findings are deduplicated, scored against exploitability and business impact, and routed to an OnGuard analyst queue during business hours — keeping noisy alerts out of the business owner’s inbox.',
      specs: ['CVSS-Informed Prioritization', 'Change-Delta Detection', 'Deduplication Logic'],
      safeguardLabel: 'Unit Economics Protection',
      safeguard: 'Automation handles 90% of continuous watching; analysts focus on verified High/Critical items — protecting SaaS margins.'
    },
    {
      num: '04',
      short: 'Alert',
      title: 'Plain-Language Alerts Where Owners Already Are',
      desc: 'Verified issues trigger immediate notifications through Telegram Bot, Email, and (on higher tiers) SMS — translating technical findings into clear English or Amharic next steps instead of raw CVE jargon.',
      specs: ['Telegram Bot API', 'Email + SMS Escalation', 'EN / አማርኛ Summaries'],
      safeguardLabel: '48h / 72h Clock Awareness',
      safeguard: 'Alerts embed incident timestamps and escalation playbooks aligned with National CERT (48h) and ECA (72h) windows.'
    },
    {
      num: '05',
      short: 'Report',
      title: 'Incident Workspace & Compliance-Ready PDF Reports',
      desc: 'Every alert feeds an auditable incident timeline with private analyst notes separated from customer updates. Monthly executive PDF reports track posture trend, resolved gaps, and open priorities.',
      specs: ['Split Internal/Client Notes', 'Exportable Monthly PDF', 'Audit-Ready Timestamp Log'],
      safeguardLabel: 'Retention & Renewal Driver',
      safeguard: 'Even in quiet months with zero breaches, owners receive tangible proof of protection and regulator-ready documentation.'
    }
  ],

  // Slide 08 Telegram alert language toggle
  telegramAlerts: {
    en: {
      dir: 'en',
      badge: 'High Severity · Verified',
      time: '02:14 EAT',
      title: 'Exposed admin panel detected on booking.abyssinia-grand.example',
      body: 'An administrative login page (/admin) became publicly reachable from the internet after a recent update. Automated brute-force attempts were detected on this path.',
      fix: 'Next step: Restrict /admin to office IP/VPN and enable MFA. Reply /ack to log acknowledgement (48h/72h clock active).'
    },
    am: {
      dir: 'am',
      badge: 'ከፍተኛ ስጋት · የተረጋገጠ',
      time: '02:14 EAT',
      title: 'በ booking.abyssinia-grand.example ላይ የተጋለጠ የአስተዳዳሪ ገጽ ተገኝቷል',
      body: 'ከቅርብ ጊዜ ማሻሻያ በኋላ የአስተዳዳሪ መግቢያ ገጽ (/admin) ከኢንተርኔት ለማንኛውም ሰው ክፍት ሆኖ ተገኝቷል። በገጹ ላይ ተደጋጋሚ የመግባት ሙከራዎች ታይተዋል።',
      fix: 'የሚቀጥለው እርምጃ፦ /admin ገጹን ለቢሮ አይፒ/VPN ብቻ ይገድቡ እና MFA ያብሩ። ማረጋገጫ ለመመዝገብ /ack ብለው ይመልሱ።'
    }
  },

  // Speaker Notes & Q&A Prep per slide (accessible via N key)
  notes: {
    1: {
      talk: 'Open calmly and confidently: "Every Ethiopian hotel, clinic, school, and online business now runs on internet-facing systems — yet almost none can afford a full-time security team. We are OnGuard: locally operated, ETB-priced external attack-surface monitoring built for Ethiopia’s new regulatory era."',
      points: [
        'State your name & team in 10 seconds before advancing.',
        'Point out that this deck is interactive and linked to two live prototypes.',
        'Target pacing: ~25 seconds.'
      ],
      qa: 'If asked immediately about status: "We are at interactive prototype stage — pre-revenue and pre-pilot — and we will show you exactly what is built vs. planned."'
    },
    2: {
      talk: 'Drag the 24-hour slider from 14:00 down to 02:00 live in front of the jury. Let the silence land for a beat: "At 2:00 AM, the office is locked. Your booking portal, mail server, and admin login are still wide open to the entire internet."',
      points: [
        'Mention Ethiopia’s rapid digitization (telebirr, Fayda, online booking, cloud portals).',
        'Do not make up breach statistics — anchor on structural reality.'
      ],
      qa: 'Jury note: Non-technical judges instantly grasp this visual without hearing a single acronym like SIEM or XDR.'
    },
    3: {
      talk: 'Frame the 4 concrete barriers without exaggeration: talent shortage (cited in NBE’s own 2026–2030 strategy), FX/USD wall for global tools, silent misconfigurations, and reactive "call after hacked" habits.',
      points: [
        'Highlight that even free global tools still require someone local who knows how to interpret and act on alerts.',
        'Keep moving — hit 35 seconds.'
      ],
      qa: 'If asked "Why doesn’t a business just hire one IT guy?": "General IT staff manage printers, Wi-Fi, and software — cybersecurity monitoring and incident triage are a different discipline."'
    },
    4: {
      talk: 'This is your strongest macro slide. Point to the live day counter to July 21, 2027: "This isn’t a ‘nice-to-have’ anymore. Ethiopia just passed Proclamation No. 1426/2026 with a one-year grace period ending July 21, 2027 — alongside PDPP 1321/2024’s 72-hour breach rule."',
      points: [
        'Name exact numbers: 12 critical sectors, 18 mandatory obligations, 48-hour National CERT reporting, 1.5M–2M ETB fines.',
        'Acknowledge PDPP 1321/2024 (ECA, data localization, up to 4% turnover penalty).',
        'Connect directly: "Regulation turns cybersecurity from an ignored cost into a boardroom deadline."'
      ],
      qa: 'Critical judge question: "Wait — doesn’t Proclamation 1426 require YOU to get licensed by INSA?" Answer immediately: "Yes — we cover that head-on on Slides 9 and 12."'
    },
    5: {
      talk: 'Show maturity by telling judges what you deliberately CUT: "If we pitched a full 24/7 enterprise SOC for six sectors on day one, you should reject us. Instead, we sharpened our wedge into non-intrusive external monitoring paid in ETB — automated margins first, compliance templates built in."',
      points: [
        'Emphasize the contrast between the left (muted/crossed out) and right (teal wedge).',
        'List the 5 automated checks in 5 seconds.'
      ],
      qa: 'This single slide neutralizes 60% of the "unrealistic student pitch" skepticism.'
    },
    6: {
      talk: 'Click through steps 01 → 03 → 04 quickly to prove you’ve thought past UI mockups. Specifically pause on Step 01 (DNS TXT ownership verification) to show you understand legal liability.',
      points: [
        'Be explicitly honest: "The current web apps are interactive prototypes; this is the target production architecture."',
        'Call out non-intrusive checks (no agents installed on client servers in Phase 1).'
      ],
      qa: 'If asked "What open-source tech will you build on?": Mention proven engines (e.g., Nuclei/OpenVAS-class checks, TLS/DNS probes, Wazuh later for log ingestion) orchestrated in a multi-tenant local platform.'
    },
    7: {
      talk: 'Toggle live between "Customer Portal" and "Operations Portal". Highlight two smart design choices: (1) Written authorization review in Admin before monitoring starts; (2) Split internal analyst notes vs. customer updates.',
      points: [
        'If internet works, you can briefly note the two live URLs (fix Vercel SPA rewrites & /admin/events fixture bug BEFORE clicking live!).',
        'If presenting offline, this embedded preview runs 100% locally.'
      ],
      qa: 'Note to self: Fix /login, /privacy, /terms 404s on onguard-gold and add vercel.json SPA rewrite on onguard-platform before demo day!'
    },
    8: {
      talk: 'Click the EN / አማርኛ toggle on the Telegram bubble and click "Send test alert". Judges in Addis LOVE seeing local context done tastefully instead of buzzwords. Point out the monthly PDF report proves value even when zero breaches happen.',
      points: [
        'Owners in Ethiopia check Telegram constantly — far higher response rate than enterprise email dashboards.',
        'Plain language beats CVE numbers every time.'
      ],
      qa: 'If asked about Amharic data privacy: "We notify via metadata/summary only — never sending sensitive patient or card data over Telegram."'
    },
    9: {
      talk: 'Walk left to right: "We earn trust where risk and licensing friction are lowest first — hotels, e-commerce, private SMEs — then move into regulated clinics and universities alongside INSA-licensed partners, and enter fintech/enterprise ONLY once accredited."',
      points: [
        'Shows deep respect for Proclamation No. 1426/2026 rather than ignoring it.',
        'Clear graduation gate between every phase.'
      ],
      qa: 'If asked "Who pays first?": "Mid-market hotels with online booking portals and growing e-commerce sites — fast decision makers, clear revenue impact of downtime or phishing."'
    },
    10: {
      talk: 'Respect existing Addis players by name — eSafe IT, ZSecuredTech, Sivatex, Nexyovi, Mager. Say: "They serve banks and large enterprises with high-touch projects. We are NOT fighting them for bank SOC contracts on day one. We sit in the underserved mid-market gap: productized, ETB-priced, self-onboarding."',
      points: [
        'Acknowledge global free tools (Cloudflare, UptimeRobot) honestly.',
        'Explain the moat: localized workflow + compliance templates + Telebirr/ETB billing + agency/host channel partnerships.'
      ],
      qa: 'If pushed on "Why won’t ZSecuredTech copy you?": "Enterprise integrators rarely chase 4,500–12,000 ETB/mo accounts because their sales and delivery costs are built for multi-million-birr contracts."'
    },
    11: {
      talk: 'Be transparent that pricing is a PROPOSED draft to validate in pilot interviews. Toggle Monthly ↔ Annual (-15%), then adjust the Break-Even slider live to show how lean automation reaches sustainability well before needing a huge SOC army.',
      points: [
        'Remind them: "Local payment rails — Telebirr, Chapa, bank transfer — remove the USD credit card barrier completely."',
        'Call out that 24/7 Incident Response is priced separately as a retainer.'
      ],
      qa: 'If asked "What are your costs?": "Lean 2–3 person early team + local VPS/hosting + Telegram/SMS gateway + licensing reserve. Software gross margin holds as long as scope stays productized."'
    },
    12: {
      talk: 'Pre-empt every hard judge question right here: "Before you ask what could kill this business — here are the four risks we take most seriously and how we design around them."',
      points: [
        'Hit INSA licensing, 24/7 payroll trap, "securing the watcher", and free DIY tools directly.',
        'This slide dramatically increases founder credibility.'
      ],
      qa: 'If asked "What happens if OnGuard itself is compromised?": "Phase 1 stores zero client passwords, database dumps, or admin keys — read-only external posture data only, plus MFA, RBAC, and strict tenant isolation."'
    },
    13: {
      talk: 'Stay brutally honest: "Today we are Prototype Complete, Pre-Revenue, Pre-Pilot. We have not pretended to have paying customers." Then walk through the exact 90-day sprint: interviews → real scanner MVP → 5 design partners.',
      points: [
        'Explicitly list the prototype cleanup items (404 routing, multi-tenant fixture fix, legal pages) so judges see engineering rigor.',
        'Tie Days 1–30 directly to customer discovery before scaling spend.'
      ],
      qa: 'Notice to presenter: Update this slide immediately once you complete your first 15 discovery interviews or sign your first LOI.'
    },
    14: {
      talk: 'Introduce the team (click the Edit button before pitching to insert real names, degrees, and certifications!). Then connect clearly to EDI-Ethiopia’s MoLS mandate: skilled youth jobs, FX import substitution, and SME resilience.',
      points: [
        'Never leave placeholder text on screen during the real pitch — press E to edit inline right now!',
        'Highlight partnership potential with Ethiopian universities/TVTs for junior analyst training.'
      ],
      qa: 'If asked about cyber talent retention: "Junior analysts train on our standardized triage playbooks with equity/growth paths, while automation keeps senior headcount lean."'
    },
    15: {
      talk: 'Close clearly with four specific asks aligned to EDI-Ethiopia — not a vague "give us money". Update the editable ETB target amount before the pitch to match the exact program ceiling (e.g., Bruh Ethiopia / seed grant cap). End with confidence and invite questions.',
      points: [
        'Walk through the 40 / 25 / 20 / 15% allocation calmly.',
        'Leave this slide up during Q&A — remember you can hit G to jump back to any slide (e.g., Slide 4 or 12) when judges ask questions!'
      ],
      qa: 'Reminder: Replace hello@onguard.example and phone placeholder via Edit Mode (E key) before your live session.'
    }
  }
};
