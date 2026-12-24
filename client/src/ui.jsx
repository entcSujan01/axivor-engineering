import { useEffect, useState } from "react";
import { Link } from "./router";
import { services, steps, reasons, faqs } from "./content";
import imgAutoCad from "./assets/plan.jpg";
import imgRevitBim from "./assets/service-cad-takeoff.jpg";
import imgStructural from "./assets/service-build-oversight.jpg";
import imgTakeoff from "./assets/service-boq-check.jpg";
import imgQaQc from "./assets/service-second-opinion.jpg";
import img3dViz from "./assets/service-3d-viz.jpg";
import imgTechDocs from "./assets/service-home-design.jpg";
import imgRetainer from "./assets/hero.jpg";

export const servicePhotos = {
  "autocad-drafting": imgAutoCad,
  "revit-bim": imgRevitBim,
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
  { slug: "revit-bim", label: "Revit / BIM", caption: "Coordinated 3D Revit modeling and accurate CAD-to-BIM conversions." },
  { slug: "structural-detailing", label: "Rebar & BBS", caption: "Shop drawings, rebar placement details, and bar bending schedules." },
  { slug: "quantity-takeoff", label: "Takeoffs", caption: "Formula-linked Excel quantity takeoffs and cost estimating workbooks." },
  { slug: "drawing-qaqc", label: "QA/QC Review", caption: "Independent constructability and redline reviews before permit or bid issue." },
  { slug: "3d-visualization", label: "3D & Docs", caption: "Photorealistic renders, technical reports, and dedicated monthly retainers." },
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

export const Logo = () => (
  <>
    <svg width="38" height="38" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M50 3V14M46 28L24 76M54 28L76 76" strokeWidth="9" />
      <circle cx="50" cy="23" r="9" strokeWidth="7" />
      <path d="M19 74L29 79L17 96ZM81 74L71 79L83 96Z" fill="currentColor" stroke="none" />
      <path d="M6 62H94M6 52V72M94 52V72" stroke="#c99a3c" strokeWidth="5" />
    </svg>
    <span>Axivor<small>Engineering</small></span>
  </>
);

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
