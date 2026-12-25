import { useEffect, useState } from "react";
import { Link } from "./router";
import { services, steps, reasons, faqs, regions, metrics, projects } from "./content";
import imgAutoCad from "./assets/plan.jpg";
import imgStructural from "./assets/service-build-oversight.jpg";
import imgTakeoff from "./assets/service-boq-check.jpg";
import imgQaQc from "./assets/service-second-opinion.jpg";
import img3dViz from "./assets/service-3d-viz.jpg";
import imgTechDocs from "./assets/service-home-design.jpg";
import imgRetainer from "./assets/hero.jpg";
import logoHeader from "./assets/axivor-logo-header.svg";
import logoHeaderReversed from "./assets/axivor-logo-header-reversed.svg";

export const servicePhotos = {
  "autocad-drafting": imgAutoCad,
  "structural-detailing": imgStructural,
  "quantity-takeoff": imgTakeoff,
  "drawing-qaqc": imgQaQc,
  "3d-visualization": img3dViz,
  "technical-docs": imgTechDocs,
  "dedicated-retainer": imgRetainer,
};

const groupLabels = {
  firm: "Core Service",
  both: "Studio & Retainer",
};

const reelScenes = [
  { slug: "autocad-drafting", label: "AutoCAD", caption: "PDF/sketch to CAD, redline updates, and clean as-built drawings to your standards." },
  { slug: "structural-detailing", label: "Rebar & BBS", caption: "Shop drawings, rebar placement details, and bar bending schedules." },
  { slug: "quantity-takeoff", label: "Takeoffs", caption: "Formula-linked Excel quantity takeoffs and cost estimating workbooks." },
  { slug: "drawing-qaqc", label: "QA/QC Review", caption: "Independent constructability and redline reviews before permit or bid issue." },
  { slug: "3d-visualization", label: "3D Visuals", caption: "Photorealistic exterior and interior renders for approvals and marketing." },
  { slug: "dedicated-retainer", label: "Retainers", caption: "Technical documentation and dedicated monthly drafting or estimating capacity." },
];

export const HeroReel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reelScenes.length);
    }, 2500); // 6 scenes × 2.5s = 15s full demo loop
    return () => clearInterval(timer);
  }, [paused]);

  const current = reelScenes[index];

  return (
    <div className="hero-reel" aria-label="Axivor Engineering 15-second service showcase">
      {reelScenes.map((scene, i) => (
        <img
          key={scene.slug}
          src={servicePhotos[scene.slug]}
          alt={scene.label}
          className={`reel-layer ${i === index ? "active" : ""} ${paused ? "paused" : ""}`}
        />
      ))}
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="wrap">
          <div className="hero-copy">
            <span className="spec light">
              Reel {String(index + 1).padStart(2, "0")} / 06 — {current.label}
            </span>
            <h1>Your offshore engineering desk.</h1>
            <p className="hero-lead">{current.caption}</p>
            <div className="hero-actions">
              <Link className="btn brass" to="contact">Request a fixed quote</Link>
              <Link className="btn line" to="services">Explore all services</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="reel-controls">
        <div className="reel-controls-inner">
          <div className="reel-tabs" role="tablist" aria-label="Service showcase scenes">
            {reelScenes.map((scene, i) => {
              const cls = i === index ? `reel-tab active${paused ? " paused" : ""}` : i < index ? "reel-tab done" : "reel-tab";
              return (
                <button
                  key={scene.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={cls}
                  onClick={() => setIndex(i)}
                >
                  <span className="reel-tab-label">{String(i + 1).padStart(2, "0")} {scene.label}</span>
                  <span className="reel-tab-bar"><span key={i === index ? index : "idle"} className="reel-tab-fill" /></span>
                </button>
              );
            })}
          </div>
          <div className="reel-meta">
            <span>15s Demo · {String(index + 1).padStart(2, "0")}/06</span>
            <button type="button" className="reel-btn" onClick={() => setPaused((p) => !p)}>
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Logo = ({ reversed = false }) => {
  if (reversed) {
    return <img className="brand-logo" src={logoHeaderReversed} alt="Axivor Engineering" />;
  }
  return (
    <>
      <img className="brand-logo logo-light" src={logoHeader} alt="Axivor Engineering" />
      <img className="brand-logo logo-dark" src={logoHeaderReversed} alt="Axivor Engineering" />
    </>
  );
};

export const Head = ({ eyebrow = "Axivor Engineering", title, text }) => (
  <div className="pagehead">
    <div className="wrap">
      <span className="spec light">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  </div>
);

export const Cards = ({ group }) => {
  const list = services.filter((s) => !group || group === "all" || s.group === group);
  return (
    <div className="cards">
      {list.map((s) => {
        const idx = services.findIndex((x) => x.slug === s.slug) + 1;
        return (
          <Link className="card" key={s.slug} to={"service-" + s.slug}>
            <div className="card-media">
              <img src={servicePhotos[s.slug]} alt={s.name} loading="lazy" />
              <span className="card-code">SVC—{String(idx).padStart(2, "0")}</span>
              <span className="card-tag">{groupLabels[s.group]}</span>
            </div>
            <div className="card-body">
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <div className="meta">
                <b>{s.price}</b>
                <span>{s.time}</span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export const Steps = () => (
  <ol className="steps">
    {steps.map(([t, d]) => (
      <li key={t}>
        <h3>{t}</h3>
        <p>{d}</p>
      </li>
    ))}
  </ol>
);

export const Reasons = () => (
  <div className="two">
    {reasons.map(([t, d], i) => (
      <div className="reason" key={t}>
        <span className="reason-idx">PILLAR 0{i + 1}</span>
        <h3>{t}</h3>
        <p>{d}</p>
      </div>
    ))}
  </div>
);

export const Faqs = ({ limit }) =>
  faqs.slice(0, limit).map(([q, a]) => (
    <details key={q}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  ));

const FlagIcon = ({ code }) => {
  switch (code) {
    case "US":
      return (
        <svg viewBox="0 0 60 36" className="region-flag" aria-hidden="true">
          <rect width="60" height="36" fill="#fff" />
          {[0, 5.54, 11.08, 16.62, 22.15, 27.69, 33.23].map((y) => (
            <rect key={y} y={y} width="60" height="2.77" fill="#b22234" />
          ))}
          <rect width="26" height="19.4" fill="#3c3b6e" />
          {[3, 8, 13, 18, 23].map((cx) =>
            [3.2, 8.2, 13.2, 17].map((cy) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" fill="#fff" />
            ))
          )}
        </svg>
      );
    case "UK":
      return (
        <svg viewBox="0 0 60 36" className="region-flag" aria-hidden="true">
          <rect width="60" height="36" fill="#012169" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#fff" strokeWidth="7" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#c8102e" strokeWidth="3.5" />
          <path d="M30 0V36M0 18H60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0V36M0 18H60" stroke="#c8102e" strokeWidth="6" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 60 36" className="region-flag" aria-hidden="true">
          <rect width="60" height="36" fill="#012169" />
          <g transform="scale(0.5)">
            <path d="M0 0L60 36M60 0L0 36" stroke="#fff" strokeWidth="7" />
            <path d="M0 0L60 36M60 0L0 36" stroke="#c8102e" strokeWidth="3.5" />
            <path d="M30 0V36M0 18H60" stroke="#fff" strokeWidth="10" />
            <path d="M30 0V36M0 18H60" stroke="#c8102e" strokeWidth="6" />
          </g>
          <circle cx="15" cy="27" r="3" fill="#fff" />
          <circle cx="44" cy="10" r="1.8" fill="#fff" />
          <circle cx="51" cy="16" r="1.7" fill="#fff" />
          <circle cx="44" cy="26" r="2" fill="#fff" />
          <circle cx="38" cy="17" r="1.7" fill="#fff" />
          <circle cx="47" cy="21" r="1.1" fill="#fff" />
        </svg>
      );
    case "NP":
      return (
        <svg viewBox="0 0 60 36" className="region-flag" aria-hidden="true">
          <rect width="60" height="36" fill="#f3f2ee" />
          <g transform="translate(17,2)">
            <polygon points="0,0 26,16 11,16 26,32 0,32" fill="#dc143c" stroke="#003893" strokeWidth="2.2" />
            <circle cx="8" cy="11" r="2.8" fill="#fff" />
            <circle cx="8" cy="24" r="3.4" fill="#fff" />
          </g>
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 60 36" className="region-flag" aria-hidden="true">
          <rect width="60" height="12" fill="#00732f" />
          <rect y="12" width="60" height="12" fill="#fff" />
          <rect y="24" width="60" height="12" fill="#000" />
          <rect width="15" height="36" fill="#ff0000" />
        </svg>
      );
    default:
      return null;
  }
};

export const Regions = () => (
  <div className="regions-grid">
    {regions.map((r) => (
      <div className="region-card" key={r.code}>
        <div className="region-top">
          <FlagIcon code={r.code} />
          <span className="region-code">{r.code}</span>
        </div>
        <h3>{r.name}</h3>
        <p className="region-sub">{r.subtitle}</p>
        <span className="region-zone">{r.zone}</span>
      </div>
    ))}
  </div>
);

export const Metrics = () => (
  <div className="metrics-grid">
    {metrics.map((m) => (
      <div className="metric-card" key={m.label}>
        <strong className="metric-val">{m.value}</strong>
        <span className="metric-label">{m.label}</span>
        <span className="metric-note">{m.note}</span>
      </div>
    ))}
  </div>
);

export const Projects = () => (
  <div className="cards">
    {projects.map((p) => (
      <article className="card project-card" key={p.code}>
        <div className="card-media">
          <img src={servicePhotos[p.photo]} alt={p.title} loading="lazy" />
          <span className="card-code">{p.code}</span>
          <span className="card-tag">{p.category}</span>
        </div>
        <div className="card-body">
          <span className="project-region">{p.region}</span>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <div className="meta">
            <b>{p.scope}</b>
          </div>
        </div>
      </article>
    ))}
  </div>
);
