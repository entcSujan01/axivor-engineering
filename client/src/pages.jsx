import { useState } from "react";
import { Link } from "./router";
import { services, groups, steps, team } from "./content";
import { HeroReel, Head, Cards, Steps, Reasons, Faqs, Regions, Metrics, Projects, servicePhotos } from "./ui";
import heroSite from "./assets/hero.jpg";
import planImg from "./assets/plan.jpg";
import secondOpinionImg from "./assets/service-second-opinion.jpg";
import team1 from "./assets/team-1.jpg";
import team2 from "./assets/team-2.jpg";
import team3 from "./assets/team-3.jpg";

const teamPhotos = { "team-1.jpg": team1, "team-2.jpg": team2, "team-3.jpg": team3 };

export const Home = () => (
  <>
    <HeroReel />

    <div className="trust">
      <div className="wrap">
        <div className="trust-item"><strong>Senior-Checked QC</strong><span>Two-signature delivery</span></div>
        <div className="trust-item"><strong>Imperial &amp; Metric</strong><span>US, UK, EU, AU ready</span></div>
        <div className="trust-item"><strong>NDA Protected</strong><span>100% private client files</span></div>
        <div className="trust-item"><strong>Fixed USD Quotes</strong><span>24-hour response time</span></div>
      </div>
    </div>

    {groups.map(([id, title], i) => (
      <section key={id} className={i ? "alt" : ""}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="spec">{i === 0 ? "Section 01 — On-Demand Packages" : "Section 02 — Scale With Us"}</span>
              <h2>{title}</h2>
            </div>
            <p>{i === 0 ? "Fixed-price drafting, quantity takeoff, and peer review packages delivered to your firm’s exact templates." : "Full documentation support, photorealistic rendering, and dedicated monthly retainers for growing practices."}</p>
          </div>
          <Cards group={id} />
        </div>
      </section>
    ))}

    <section className="metrics-band">
      <div className="wrap">
        <Metrics />
      </div>
    </section>

    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="spec">Selected Portfolio</span>
            <h2>Previous works</h2>
          </div>
          <p>Sample freelancing and on-site engineering deliverables completed for clients across the US, UK, Australia, Nepal, and Dubai.</p>
        </div>
        <Projects />
      </div>
    </section>

    <section className="alt">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="spec">Global Coverage</span>
            <h2>Regions we serve</h2>
          </div>
          <p>Delivering CAD drafting, detailing, estimating, and documentation aligned with local codes, units, and time zones.</p>
        </div>
        <Regions />
      </div>
    </section>

    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="spec">Section 03 — Workflow</span>
            <h2>How it works</h2>
          </div>
          <Link className="btn sm" to="process">See detailed process</Link>
        </div>
        <Steps />
      </div>
    </section>

    <section className="alt">
      <div className="wrap split">
        <div className="frame-box">
          <img src={planImg} alt="Annotated floor plan with engineer redline review comments on a desk" />
          <div className="frame-caption">
            <span>Sheet A-102 · Redline Review</span>
            <span>Two-Signature QC</span>
          </div>
        </div>
        <div>
          <span className="spec">Deliverable Standard</span>
          <h2>Ready to drop straight into your workflow.</h2>
          <p>Every package arrives clean, coordinated, and documented—not half-finished drafts that force your team to redraw everything.</p>
          <ul className="checklist">
            <li>Layered DWG or formula-linked Excel matched to your template</li>
            <li>Clear RFI / assumption log noting any drawing gaps or conflicts</li>
            <li>Senior engineer QC sign-off on every sheet before delivery</li>
          </ul>
          <Link className="btn" to="service-autocad-drafting">See AutoCAD drafting</Link>
        </div>
      </div>
    </section>

    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="spec">Section 04 — Independence</span>
            <h2>Why Axivor</h2>
          </div>
          <Link className="btn sm" to="about">Read our pledge</Link>
        </div>
        <Reasons />
      </div>
    </section>

    <section className="alt">
      <div className="wrap faq-layout">
        <div className="faq-side">
          <span className="spec">Section 05 — Clarifications</span>
          <h2>Common questions</h2>
          <p>Clear answers on licensing, payments, confidentiality, and site oversight boundaries.</p>
          <Link className="btn sm" to="faq">Read all questions</Link>
        </div>
        <div>
          <Faqs limit={3} />
        </div>
      </div>
    </section>
  </>
);

export const Services = () => {
  const [filter, setFilter] = useState("all");
  return (
    <>
      <Head
        eyebrow="Scope & Pricing"
        title="Services"
        text="Indicative starting ranges in US dollars. You receive a fixed written quote and delivery date before any work begins."
      />
      <section>
        <div className="wrap">
          <div className="filter-bar" role="tablist" aria-label="Filter services by category">
            <button type="button" className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All Services (7)</button>
            <button type="button" className={`filter-btn ${filter === "firm" ? "active" : ""}`} onClick={() => setFilter("firm")}>Drafting, Detailing &amp; Estimating (4)</button>
            <button type="button" className={`filter-btn ${filter === "both" ? "active" : ""}`} onClick={() => setFilter("both")}>3D, Docs &amp; Retainers (3)</button>
          </div>
          <Cards group={filter} />
        </div>
      </section>
    </>
  );
};

export const Service = ({ slug }) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  const List = ({ title, items }) => (
    <>
      <h2>{title}</h2>
      <ul className="checklist">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </>
  );
  return (
    <>
      <Head eyebrow="Service Specification" title={s.name} text={s.summary} />
      <section>
        <div className="wrap detail">
          <div>
            <img className="service-hero-img" src={servicePhotos[s.slug]} alt={s.name} />
            <List title="What is included" items={s.includes} />
            <List title="What we need from you" items={s.needs} />
            <h2>Not included</h2>
            <p>{s.excludes}</p>
          </div>
          <aside>
            <span className="spec">Indicative Terms</span>
            <p>Price range<b>{s.price}</b></p>
            <p>Turnaround<b>{s.time}</b></p>
            <p>Timing starts once we receive your complete files and confirm scope in writing.</p>
            <Link className="btn" to="contact">Request a fixed quote</Link>
          </aside>
        </div>
      </section>
    </>
  );
};

export const Process = () => (
  <>
    <Head
      eyebrow="Delivery Protocol"
      title="How it works"
      text="Four transparent stages, with scope, pricing, and exclusions agreed in writing before work starts."
    />
    <section>
      <div className="wrap timeline">
        {steps.map(([title, desc], i) => (
          <div className="tl-row" key={title}>
            <div className="tl-num">0{i + 1}<small>Stage</small></div>
            <div className="tl-content">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    <section className="alt">
      <div className="wrap split">
        <div>
          <span className="spec">Two-Signature Quality Check</span>
          <h2>Every file is checked before you see it.</h2>
          <p>No solo sign-offs. One engineer prepares the review, takeoff, or drawing set; a senior NEC-registered engineer audits it independently before release.</p>
          <Link className="btn" to="contact">Start with your files</Link>
        </div>
        <div className="frame-box">
          <img src={secondOpinionImg} alt="Structural blueprint marked up with red-ink engineering review notes" />
          <div className="frame-caption">
            <span>QC Mark-up · Rev 02</span>
            <span>Senior Checked</span>
          </div>
        </div>
      </div>
    </section>
  </>
);

export const About = () => (
  <>
    <Head
      eyebrow="Global Freelance Studio"
      title="Why Axivor"
      text="A senior-led offshore engineering desk helping international firms, contractors, and developers deliver more without local hiring overhead."
    />
    <section>
      <div className="wrap split">
        <div>
          <span className="spec">Our Mandate</span>
          <h2>The reliability of an in-house desk, at freelance flexibility.</h2>
          <p>Most foreign clients hesitate to outsource drafting or estimating because of inconsistent quality and slow communication. Axivor solves that by pairing dedicated drafters and estimators with senior engineering review on every file.</p>
          <Link className="btn brass" to="contact">Start a test task</Link>
        </div>
        <div className="frame-box">
          <img src={heroSite} alt="Senior civil engineer reviewing structural drawings" />
          <div className="frame-caption">
            <span>Senior-Led Studio</span>
            <span>Global Remote Delivery</span>
          </div>
        </div>
      </div>
    </section>
    <section className="alt">
      <div className="wrap">
        <Reasons />
      </div>
    </section>
    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="spec">Direct Comparison</span>
            <h2>How we compare</h2>
          </div>
        </div>
        <table className="compare-table">
          <thead>
            <tr><th>Dimension</th><th>Unchecked Freelancer</th><th>With Axivor Engineering</th></tr>
          </thead>
          <tbody>
            <tr><td>Quality Control</td><td>Single person checks their own work</td><td>Two-signature preparer + senior review</td></tr>
            <tr><td>Standards</td><td>Generic layers, messy formatting</td><td>Matched to your title block &amp; units</td></tr>
            <tr><td>Pricing</td><td>Unpredictable hourly billing</td><td>Published USD ranges &amp; fixed quotes</td></tr>
            <tr><td>Confidentiality</td><td>Unclear data handling</td><td>NDA-ready &amp; strictly private files</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </>
);

export const Team = () => (
  <>
    <Head
      eyebrow="Accountability"
      title="Our team"
      text="You always know who prepares your work and which senior engineer reviews and signs it."
    />
    <section>
      <div className="wrap">
        <div className="team-grid">
          {team.map(([name, role, creds, skill, photo]) => (
            <article className="team-card" key={role}>
              <div className="team-media">
                <img src={teamPhotos[photo]} alt={"Portrait photo of " + name + ", " + role} />
              </div>
              <div className="team-body">
                <span className="team-role">{role}</span>
                <h3>{name}</h3>
                <p>{skill}</p>
                <div className="team-cred">{creds}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export const Faq = () => (
  <>
    <Head
      eyebrow="Clarifications"
      title="Questions and answers"
      text="Licensing limits, payment milestones, confidentiality, and how site oversight works."
    />
    <section>
      <div className="wrap faq-layout">
        <div className="faq-side">
          <span className="spec">Still unsure?</span>
          <h3>Talk to an engineer directly.</h3>
          <p>Send us your drawings or quote and we will confirm whether our scope fits your project within 24 hours.</p>
          <Link className="btn sm" to="contact">Send an enquiry</Link>
        </div>
        <div>
          <Faqs />
        </div>
      </div>
    </section>
  </>
);

export const Privacy = () => (
  <>
    <Head eyebrow="Legal" title="Privacy" text="How we handle what you send us." />
    <section>
      <div className="wrap narrow">
        <p>We collect the details you enter in the enquiry form to reply to you and prepare a quote. We do not sell or share them with contractors or third parties.</p>
        <p>Access is limited to the engineers handling your enquiry. To view, correct, or delete your data, email <a href="mailto:hello@axivorengineering.com">hello@axivorengineering.com</a>.</p>
      </div>
    </section>
  </>
);

export const NotFound = () => (
  <Head eyebrow="404" title="Page not found" text="Use the navigation menu above to return to a valid page." />
);
