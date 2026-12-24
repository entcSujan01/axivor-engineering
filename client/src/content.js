export const services = [
  {
    slug: "cad-takeoff",
    group: "firm",
    name: "PDF / Sketch to AutoCAD & BIM Drafting",
    price: "$40–350",
    time: "2–5 days",
    summary: "Clean, layered DWG and Revit drafting built strictly to your office CAD standards, title blocks, and units.",
    includes: [
      "Layered AutoCAD (DWG) or Revit sheets in Imperial or Metric",
      "As-built redraws from marked-up PDFs, redlines, or site sketches",
      "Senior engineer QC check before every delivery",
    ],
    needs: [
      "PDF markups, sketches, or existing base drawings",
      "Your layer naming, CTB/plot style, and title block template",
      "Target software version and deadline",
    ],
    excludes: "Professional engineering (PE/SE) stamping. Your Engineer of Record reviews and stamps.",
  },
  {
    slug: "boq-check",
    group: "firm",
    name: "Quantity Takeoff & Cost Estimation",
    price: "$100–400",
    time: "2–5 days",
    summary: "Accurate material takeoffs and structured Excel BOQ workbooks to help you bid faster and protect your margins.",
    includes: [
      "Itemized concrete, rebar, masonry, finishes, and earthwork quantities",
      "Transparent formula-linked Excel workbook with stated assumptions",
      "Clarification RFI list highlighting drawing gaps or conflicts",
    ],
    needs: [
      "Bid set drawings (PDF or DWG)",
      "Preferred unit system (Imperial or Metric) and CSI/BOQ format",
      "Specific trades or packages in scope",
    ],
    excludes: "Live local vendor pricing unless supplied, and contractor bid negotiation.",
  },
  {
    slug: "second-opinion",
    group: "firm",
    name: "Drawing QC & Redline Peer Review",
    price: "$75–250",
    time: "2–4 days",
    summary: "An independent senior eye on your drawing sets to catch coordination clashes, missing dimensions, and drafting errors before issue.",
    includes: [
      "Marked-up PDF redlines covering architectural and structural coordination",
      "Prioritized punch list ranked by issue severity",
      "30-minute handover call aligned with your time zone",
    ],
    needs: [
      "Current drawing set (PDF) and design brief",
      "Governing code or firm QA checklist (if applicable)",
      "Areas of concern before permit or construction issue",
    ],
    excludes: "Code-compliance certification or PE stamping for permit submission.",
  },
  {
    slug: "3d-visualization",
    group: "both",
    name: "3D Exterior & Interior Visualization",
    price: "$120–450",
    time: "4–7 days",
    summary: "Client-ready architectural renders that speed up approvals for developers, architects, and design-build teams.",
    includes: [
      "3–5 high-resolution daylight or dusk rendered views",
      "Material, glazing, landscaping, and lighting calibration",
      "One structured round of revision markups",
    ],
    needs: [
      "CAD plans/elevations or SketchUp/Revit base model",
      "Material palette or reference photography",
      "Camera angles and output resolution requirements",
    ],
    excludes: "Full cinematic walkthrough animations (available on custom quote).",
  },
  {
    slug: "home-design",
    group: "both",
    name: "Residential Design & Construction Documentation",
    price: "$700–2,500",
    time: "3–6 weeks",
    summary: "End-to-end schematic plans, elevations, sections, and structural drafting support for custom residential projects.",
    includes: [
      "Coordinated floor plans, elevations, and building sections",
      "Draft structural framing & detailing package",
      "Summary material takeoff workbook",
    ],
    needs: [
      "Survey/plot dimensions and design brief",
      "Applicable local code references or guidelines",
      "Primary decision-maker for stage approvals",
    ],
    excludes: "PE/Architect stamping for overseas permit submission and MEP engineering.",
  },
  {
    slug: "build-oversight",
    group: "nrn",
    name: "Dedicated Remote Drafting Retainer",
    price: "$600–1,800 / mo",
    time: "24–48 hr turnaround",
    summary: "Ongoing weekly CAD, BIM, takeoff, and redline capacity for busy practices without full-time local overhead.",
    includes: [
      "Priority queue with a dedicated drafter & senior reviewer",
      "Weekly hour & deliverable tracking log",
      "NDA protection and strict file confidentiality",
    ],
    needs: [
      "Your studio CAD standards and workflow guide",
      "Preferred communication channel (Slack, Teams, or Email)",
      "Expected weekly hours or recurring task volume",
    ],
    excludes: "Local engineering sign-off or liability outside agreed drafting scope.",
  },
];

export const groups = [
  ["firm", "Core Services for Foreign Firms & Contractors"],
  ["both", "Design Support & Ongoing Retainers"],
];

export const steps = [
  ["Send your brief & files", "Share PDFs, sketches, or bid sets with your standards and target deadline. NDA available upfront."],
  ["Receive a fixed quote", "Within 24 hours we confirm exact scope, unit system, fixed USD fee, and delivery date in writing."],
  ["Drafted & senior-checked", "One specialist prepares the deliverable; a senior civil/architectural lead performs a line-by-line QC check."],
  ["Delivered in your format", "Get clean DWG, Revit, Excel, or high-res renders—plus a quick handover call in your time zone."],
];

export const reasons = [
  ["Built for Global Studios", "Fluent English communication, Imperial & Metric fluency, and flexible overlap with US, UK, EU, Canada, and Australia time zones."],
  ["Two-Signature Quality Check", "Unlike anonymous solo freelancers, every file we ship is prepared by a specialist and independently checked by a senior engineer."],
  ["Transparent Fixed Pricing", "Published USD starting ranges with fixed written quotes per scope. No surprise hours, no hidden markups, and easy international invoicing."],
  ["Strict Confidentiality & NDA", "Your drawings, client data, and bid prices stay private. We work under your NDA and never publish client work without written permission."],
];

export const faqs = [
  ["Can you stamp drawings for US, UK, Canada, or Australian permits?", "No. We are an independent engineering & drafting support team—not your local Engineer of Record. Your licensed PE/SE/Chartered Engineer reviews and stamps the final set."],
  ["Which software and drawing standards do you support?", "AutoCAD (DWG), Revit, SketchUp, Lumion/Enscape, Bluebeam PDF markups, and formula-linked Excel takeoff workbooks in both Imperial (ft-in) and Metric (mm/m) units."],
  ["How do international payments and retainers work?", "Fixed-price projects begin with a 40–50% deposit and the balance upon final delivery review. Monthly retainers are billed via standard international invoice (bank wire, Wise, or Payoneer)."],
  ["Will you sign an NDA and protect our client files?", "Yes. We routinely sign mutual or client-supplied NDAs. Files are used strictly for your project and never shared, reused, or added to public portfolios without written approval."],
  ["What time zones do you overlap with?", "We are based in Nepal (UTC+5:45), giving natural morning/afternoon overlap with Europe, the UK, the Middle East, and Australia, plus flexible evening handover calls for US/Canada teams."],
  ["Can we start with a small paid test task?", "Yes. Most foreign clients start with a single PDF-to-CAD sheet, redline set, or one-trade takeoff before scaling into larger packages or a monthly retainer."],
];

export const team = [
  ["Er. Rajesh Shrestha", "Lead Structural Engineer & QC Lead", "14 years · Senior Structural Review", "Structural drafting, peer review, and final two-signature QC sign-off", "team-1.jpg"],
  ["Ar. Sunita Maharjan", "Architecture, CAD & BIM Lead", "10 years · AutoCAD / Revit / 3D", "Architectural documentation, studio standards, and photorealistic visualization", "team-2.jpg"],
  ["Er. Bikash Adhikari", "Estimating & Quantity Takeoff Lead", "11 years · BOQ & Cost Takeoffs", "Structured Excel takeoffs, bid-set quantity audits, and scope verification", "team-3.jpg"],
];
