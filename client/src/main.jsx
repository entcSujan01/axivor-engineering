import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { useRoute, Link } from "./router";
import { Logo } from "./ui";
import * as P from "./pages";
import Contact from "./Contact";
import { services } from "./content";
import "./styles.css";
const nav = [["services","Services"],["process","How It Works"],["about","Why Axivor"],["team","Team"],["faq","FAQ"]];
const pages = { "": P.Home, services: P.Services, process: P.Process, about: P.About, team: P.Team, faq: P.Faq, privacy: P.Privacy, contact: Contact };
function App() {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const slug = route.startsWith("service-") ? route.slice(8) : null;
  const Page = pages[route] || P.NotFound;
  useEffect(() => {
    const label = services.find((s) => s.slug === slug)?.name || nav.find((n) => n[0] === route)?.[1];
    document.title = (label ? label + " | " : "") + "Axivor Engineering";
  }, [route]);
  const close = () => setOpen(false);
  return (<>
    <header><div className="wrap bar">
      <Link className="brand" onClick={close}><Logo /></Link>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "open" : ""}>{nav.map(([to, l]) => <Link key={to} to={to} onClick={close} aria-current={route === to ? "page" : undefined}>{l}</Link>)}
        <Link className="btn" to="contact" onClick={close}>Book a 15-Min Call</Link></nav>
    </div></header>
    <main>{slug ? <P.Service slug={slug} /> : <Page />}</main>
    {route !== "contact" && <div className="cta"><div className="wrap"><h2>Have a drawing, quote or deadline?</h2><Link className="btn brass" to="contact">Start an enquiry</Link></div></div>}
    <footer><div className="wrap foot">
      <div><Link className="brand"><Logo /></Link><p>Kathmandu, Nepal. Remote support worldwide.</p></div>
      <div><h3>Services</h3>{services.map((s) => <Link key={s.slug} to={"service-" + s.slug}>{s.name}</Link>)}</div>
      <div><h3>Company</h3>{nav.slice(1).map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}<Link to="privacy">Privacy</Link></div>
      <div><h3>Contact</h3><a href="mailto:hello@axivorengineering.com">hello@axivorengineering.com</a><span>@axivorengineering</span></div>
    </div><p className="wrap">© {new Date().getFullYear()} Axivor Engineering</p></footer>
  </>);
}
createRoot(document.getElementById("root")).render(<App />);
