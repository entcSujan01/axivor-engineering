import { useState } from "react";
import { Head } from "./ui";
import { Link, PREVIEW } from "./router";
import { services } from "./content";

const WA = import.meta.env.VITE_WHATSAPP;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    if (PREVIEW) return setStatus("This is a preview, so nothing was sent.");
    setBusy(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Thank you. We have received your brief and will reply within 24 hours.");
    } catch {
      setStatus("We could not send your enquiry. Please email hello@axivorengineering.com.");
    }
    setBusy(false);
  }

  return (
    <>
      <Head
        eyebrow="Start a Project or Test Task"
        title="Request a fixed quote"
        text="Tell us about your drawings, unit system, and deadline. We reply within 24 hours with a fixed USD quote or to arrange a 15-minute intro call."
      />
      <section>
        <div className="wrap detail">
          <form onSubmit={submit}>
            <label>Name<input name="name" required maxLength={100} placeholder="Your full name" /></label>
            <label>Work Email<input name="email" type="email" required maxLength={200} placeholder="name@company.com" /></label>
            <label>Country / Time Zone<input name="country" maxLength={80} placeholder="e.g. USA (EST), UK (GMT), Australia (AEST)" /></label>
            <label>Service<select name="projectType">{services.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label>
            <label>Project Stage<select name="stage"><option>One-off project / test task</option><option>Active bid / takeoff</option><option>Ongoing drafting retainer</option><option>Design / permit preparation</option></select></label>
            <label>Project Brief &amp; Deadline<textarea name="message" rows={5} required maxLength={3000} placeholder="Share software format (AutoCAD/Revit/Excel), Imperial or Metric, sheet count, and target turnaround." /></label>
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="check"><input type="checkbox" required /> <span>I agree to the <Link to="privacy">privacy notice</Link>. NDA available on request.</span></label>
            <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send project brief"}</button>
            <p role="status">{status}</p>
          </form>
          <aside>
            <span className="spec">Direct Contact</span>
            <p>Email<b><a href="mailto:hello@axivorengineering.com">hello@axivorengineering.com</a></b></p>
            {WA && <p>WhatsApp<b><a href={"https://wa.me/" + WA}>+{WA}</a></b></p>}
            <p>Response Time<b>Within 24 hours</b></p>
            <p>Payment Options<b>Wise · Payoneer · Bank Wire</b></p>
            <p>Social<b>@axivorengineering</b></p>
          </aside>
        </div>
      </section>
    </>
  );
}
