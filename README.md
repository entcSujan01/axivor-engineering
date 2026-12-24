# Axivor Engineering website (MERN)
Needs Node 20+ and MongoDB.

Local: `npm run install-all`, copy each `.env.example` to `.env`, then `npm run dev` (http://localhost:5173).
Production: `npm run install-all && npm run build && npm start`, or use the Dockerfile. Put HTTPS in front.
Enquiries: `curl -H "x-admin-key: KEY" https://yourdomain/api/inquiries`. Health: `/api/health`.
Edit content in `client/src/content.js`, styles in `client/src/styles.css`, images in `client/src/assets/`.
Before launch: team details, WhatsApp number, confirmed prices and turnaround, real photos, legal review of the privacy page, database backups.
