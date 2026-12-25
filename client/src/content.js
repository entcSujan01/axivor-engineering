export const services = [
  {
    slug: "autocad-drafting",
    group: "firm",
    name: "AutoCAD Drafting & As-Built Drawings",
    price: "$40–250",
    time: "2–4 days",
    summary: "PDF or sketch to CAD, redline updates, and clean as-built drawings built strictly to your layer and title-block standards.",
    includes: [
      "PDF/sketch-to-DWG conversion in Imperial or Metric units",
      "Redline markups, revisions, and permit-set cleanups",
      "As-built architectural and structural drawing updates",
      "Senior drafter QC check before delivery",
    ],
    needs: [
      "PDFs, sketches, or marked-up redlines",
      "Your layer naming, CTB/plot style, and title block template",
      "Required AutoCAD version and deadline",
    ],
    excludes: "Professional engineering (PE/SE) stamping. Your Engineer of Record reviews and signs off.",
  },
  {
    slug: "structural-detailing",
    group: "firm",
    name: "Structural Detailing & Bar Bending Schedules",
    price: "$120–500",
    time: "3–7 days",
    summary: "Shop drawings, rebar placement drawings, and bar bending schedules (BBS) prepared for clear, error-free site execution.",
    includes: [
      "Reinforced concrete beam, column, slab, footing, and stair rebar drawings",
      "Structured bar bending schedules (BBS) with cut lengths and steel weights",
      "General arrangement and structural shop drawings in DWG & PDF",
    ],
    needs: [
      "Approved structural design drawings or engineer markups",
      "Applicable code standard (ACI, BS/Eurocode, AS, or IS)",
      "Preferred BBS spreadsheet format and bar diameter notation",
    ],
    excludes: "Structural calculation sign-off or PE/SE stamping for permit submission.",
  },
  {
    slug: "quantity-takeoff",
    group: "firm",
    name: "Quantity Takeoff & Cost Estimating",
    price: "$100–400",
    time: "2–5 days",
    summary: "Itemized material takeoffs and formula-linked Excel estimating workbooks to help contractors and developers bid with confidence.",
    includes: [
      "Concrete, rebar, masonry, earthwork, finishes, and framing takeoffs",
      "Transparent Excel workbook with stated assumptions and formulas",
      "RFI log flagging missing dimensions or drawing conflicts",
    ],
    needs: [
      "Bid set drawings (PDF or DWG)",
      "Preferred trade scope, CSI/BOQ format, and unit system",
      "Bid submission deadline",
    ],
    excludes: "Live local vendor/subcontractor quotes unless provided.",
  },
  {
    slug: "drawing-qaqc",
    group: "firm",
    name: "Drawing QA/QC & Constructability Review",
    price: "$75–250",
    time: "2–4 days",
    summary: "Independent senior review of drawing sets to catch coordination clashes, missing details, and buildability risks before issue.",
    includes: [
      "Annotated PDF redlines across architectural and structural sheets",
      "Prioritized issue register ranked by severity and cost impact",
      "30-minute handover call aligned with your time zone",
    ],
    needs: [
      "Current PDF drawing set and design brief",
      "Applicable QA checklist or project standards (if any)",
      "Specific areas of concern prior to bid or construction",
    ],
    excludes: "Formal code-compliance certification or PE/SE stamping.",
  },
  {
    slug: "3d-visualization",
    group: "both",
    name: "3D Exterior & Interior Visualization",
    price: "$120–450",
    time: "4–7 days",
    summary: "Client-ready architectural renders that accelerate design approvals and marketing for developers, architects, and builders.",
    includes: [
      "3–5 high-resolution daylight or dusk exterior/interior renders",
      "Realistic materials, glazing, lighting, and landscaping",
      "One structured revision round based on marked-up comments",
    ],
    needs: [
      "Plans/elevations or SketchUp 3D base model",
      "Material palette and reference imagery",
      "Preferred camera angles and output resolution",
    ],
    excludes: "Full walkthrough animations (available on custom quote).",
  },
  {
    slug: "technical-docs",
    group: "both",
    name: "Technical Documentation & Reports",
    price: "$90–350",
    time: "2–6 days",
    summary: "Clear, submission-ready engineering specifications, construction method statements, QA plans, and technical reports.",
    includes: [
      "Project specifications, material submittals, and scope narratives",
      "Construction method statements and inspection checklists",
      "Cleanly formatted Word/PDF reports tailored to your branding",
    ],
    needs: [
      "Drawing set, scope outline, or technical notes",
      "Company template or submission guidelines",
      "Target audience (client, consultant, or site team)",
    ],
    excludes: "Legal contract drafting or stamped geotechnical/environmental certifications.",
  },
  {
    slug: "dedicated-retainer",
    group: "both",
    name: "Dedicated Remote Drafter or Estimator",
    price: "$600–1,800 / mo",
    time: "24–48 hr turnaround",
    summary: "Monthly retainer giving your practice reliable, NDA-protected CAD, detailing, or estimating capacity without hiring overhead.",
    includes: [
      "Dedicated drafter or estimator plus senior engineer QC review",
      "Priority task queue with weekly hours & deliverable log",
      "Direct Slack, Teams, or email collaboration under your NDA",
    ],
    needs: [
      "Your studio CAD or estimating templates",
      "Expected weekly hours or recurring task volume",
      "Preferred communication channel and time-zone window",
    ],
    excludes: "Local engineering sign-off or PE/SE liability outside agreed scope.",
  },
];

export const groups = [
  ["firm", "Core Drafting, Detailing & Estimating Services"],
  ["both", "Visualization, Documentation & Monthly Retainers"],
];

export const steps = [
  ["Send your brief & files", "Share PDFs, sketches, or bid sets with your standards and target deadline. NDA available upfront."],
  ["Receive a fixed quote", "Within 24 hours we confirm exact scope, unit system, fixed USD fee, and delivery date in writing."],
  ["Drafted & senior-checked", "One specialist prepares the deliverable; a senior civil/architectural lead performs a line-by-line QC check."],
  ["Delivered in your format", "Get clean DWG, Excel, PDF reports, or high-res renders—plus a quick handover call in your time zone."],
];

export const reasons = [
  ["Built for Global Studios", "Fluent English communication, Imperial & Metric fluency, and flexible overlap with US, UK, EU, Canada, and Australia time zones."],
  ["Two-Signature Quality Check", "Unlike anonymous solo freelancers, every file we ship is prepared by a specialist and independently checked by a senior engineer."],
  ["Transparent Fixed Pricing", "Published USD starting ranges with fixed written quotes per scope. No surprise hours, no hidden markups, and easy international invoicing."],
  ["Strict Confidentiality & NDA", "Your drawings, client data, and bid prices stay private. We work under your NDA and never publish client work without written permission."],
];

export const faqs = [
  ["Can you stamp drawings for US, UK, Canada, or Australian permits?", "No. We are an independent engineering & drafting support team—not your local Engineer of Record. Your licensed PE/SE/Chartered Engineer reviews and stamps the final set."],
  ["Which software and drawing standards do you support?", "AutoCAD (DWG), SketchUp, Lumion/Enscape, Bluebeam PDF markups, and formula-linked Excel takeoff/BBS workbooks in both Imperial (ft-in) and Metric (mm/m) units."],
  ["How do international payments and retainers work?", "Fixed-price projects begin with a 40–50% deposit and the balance upon final delivery review. Monthly retainers are billed via standard international invoice (bank wire, Wise, or Payoneer)."],
  ["Will you sign an NDA and protect our client files?", "Yes. We routinely sign mutual or client-supplied NDAs. Files are used strictly for your project and never shared, reused, or added to public portfolios without written approval."],
  ["What time zones do you overlap with?", "We are based in Nepal (UTC+5:45), giving natural morning/afternoon overlap with Europe, the UK, the Middle East, and Australia, plus flexible evening handover calls for US/Canada teams."],
  ["Can we start with a small paid test task?", "Yes. Most foreign clients start with a single PDF-to-CAD sheet, redline set, rebar detail, or one-trade takeoff before scaling into larger packages or a monthly retainer."],
];

export const team = [
  ["Er. Rajesh Shrestha", "Lead Structural Engineer & QC Lead", "14 years · Senior Structural Review", "Structural detailing, BBS, constructability review, and two-signature QC sign-off", "team-1.jpg"],
  ["Ar. Sunita Maharjan", "Architecture, CAD & 3D Lead", "10 years · AutoCAD / 3D Visuals", "AutoCAD drafting, technical documentation, and photorealistic visualization", "team-2.jpg"],
  ["Er. Bikash Adhikari", "Estimating & Quantity Takeoff Lead", "11 years · BOQ & Cost Takeoffs", "Structured Excel takeoffs, technical reports, bid-set audits, and scope verification", "team-3.jpg"],
];

export const regions = [
  { code: "US", name: "United States", subtitle: "Imperial (ft-in) · ACI / AIA", zone: "EST / PST overlap" },
  { code: "UK", name: "United Kingdom", subtitle: "Metric (mm/m) · BS / Eurocode", zone: "GMT / BST overlap" },
  { code: "AU", name: "Australia", subtitle: "Metric (mm/m) · AS Standards", zone: "AEST / AWST overlap" },
  { code: "NP", name: "Nepal", subtitle: "Metric / Feet · NBC & IS Codes", zone: "UTC+5:45 HQ" },
  { code: "AE", name: "Dubai (UAE)", subtitle: "Metric (mm/m) · BS / ACI / DM", zone: "GST direct overlap" },
];

export const metrics = [
  { value: "30+", label: "Engineers & Drafters", note: "Civil, structural, CAD & estimating" },
  { value: "500+", label: "Projects Completed", note: "Freelancing & on-site combined" },
  { value: "5", label: "Global Markets", note: "US · UK · AU · Nepal · Dubai" },
  { value: "24 hr", label: "Quote Turnaround", note: "Fixed USD scope in writing" },
];

export const projects = [
  {
    code: "PRJ—01",
    title: "Multi-Unit Townhouse Permit & As-Built CAD Set",
    region: "Texas, USA",
    category: "AutoCAD Drafting",
    photo: "autocad-drafting",
    summary: "Converted 28 marked-up PDF sheets and site sketches into layered Imperial DWG permit and as-built drawings aligned with client AIA standards.",
    scope: "28 Sheets · 4-Day Delivery",
  },
  {
    code: "PRJ—02",
    title: "Commercial Warehouse Rebar & BBS Package",
    region: "Dubai, UAE",
    category: "Structural Detailing",
    photo: "structural-detailing",
    summary: "Prepared footing, column, and tie-beam reinforcement shop drawings with a complete bar bending schedule (BBS) and steel tonnage summary.",
    scope: "BS/ACI · 110 MT Steel",
  },
  {
    code: "PRJ—03",
    title: "Residential Subdivision Concrete & Finishes Takeoff",
    region: "London, UK",
    category: "Quantity Takeoff",
    photo: "quantity-takeoff",
    summary: "Delivered a formula-linked Excel BOQ covering earthwork, concrete, masonry, and internal finishes plus an RFI log flagging 9 drawing gaps.",
    scope: "Metric BOQ · 3-Day Bid Turnaround",
  },
  {
    code: "PRJ—04",
    title: "Contemporary Villa Exterior & Interior Visuals",
    region: "Sydney, Australia",
    category: "3D Visualization",
    photo: "3d-visualization",
    summary: "Produced 5 high-resolution daylight and dusk architectural renders from 2D CAD elevations to accelerate client and council approval.",
    scope: "5 Renders · 1 Revision Round",
  },
  {
    code: "PRJ—05",
    title: "3-Storey RCC Frame Constructability & QA/QC Audit",
    region: "Kathmandu, Nepal",
    category: "Drawing QA/QC",
    photo: "drawing-qaqc",
    summary: "Completed an independent architectural and structural redline review catching beam-column clashes and missing lintel details prior to excavation.",
    scope: "Redline Report · Senior Signed",
  },
  {
    code: "PRJ—06",
    title: "Ongoing Shop Drawing & Estimating Desk",
    region: "Melbourne, Australia",
    category: "Dedicated Retainer",
    photo: "dedicated-retainer",
    summary: "Embedded a dedicated drafter and estimating lead supporting weekly tender takeoffs, redline updates, and method statements under NDA.",
    scope: "Monthly Retainer · 24–48 hr SLA",
  },
];
