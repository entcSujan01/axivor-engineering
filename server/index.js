import "dotenv/config";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

const { MONGODB_URI, PORT = 5000, ADMIN_KEY, SMTP_URL, NOTIFY_TO, MAIL_FROM } = process.env;
if (!MONGODB_URI) throw new Error("MONGODB_URI is not set");

const field = (maxlength, required = false) => ({ type: String, trim: true, maxlength, required });
const Inquiry = mongoose.model("Inquiry", new mongoose.Schema({
  name: field(100, true), email: { ...field(200, true), match: /^\S+@\S+\.\S+$/ },
  country: field(80), projectType: field(60), stage: field(60), message: field(3000, true),
}, { timestamps: true }));

const mailer = SMTP_URL && NOTIFY_TO ? nodemailer.createTransport(SMTP_URL) : null;
const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (req, res) => res.status(mongoose.connection.readyState === 1 ? 200 : 503).json({ db: mongoose.connection.readyState }));

app.post("/api/inquiries", limit, async (req, res) => {
  const { name, email, country, projectType, stage, message, website } = req.body || {};
  if (website) return res.status(201).json({ ok: true }); // spam trap
  try {
    const doc = await Inquiry.create({ name, email, country, projectType, stage, message });
    res.status(201).json({ ok: true });
    mailer?.sendMail({ from: MAIL_FROM || NOTIFY_TO, to: NOTIFY_TO, replyTo: doc.email, subject: "New Axivor enquiry",
      text: [doc.name, doc.email, doc.country, doc.projectType, doc.stage, "", doc.message].join("\n") })
      .catch((e) => console.error("Email alert failed:", e.message));
  } catch (err) {
    if (err.name === "ValidationError") return res.status(400).json({ error: "Please check your details." });
    console.error(err);
    res.status(500).json({ error: "Could not save your enquiry." });
  }
});

app.get("/api/inquiries", limit, async (req, res) => {
  if (!ADMIN_KEY || req.get("x-admin-key") !== ADMIN_KEY) return res.status(401).json({ error: "Unauthorized" });
  try { res.json(await Inquiry.find().sort({ createdAt: -1 }).limit(100)); }
  catch { res.status(500).json({ error: "Could not load enquiries." }); }
});

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));
app.use(express.static(dist));
app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));

mongoose.connect(MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log("Listening on " + PORT)))
  .catch((e) => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
