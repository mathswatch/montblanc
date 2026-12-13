// Vercel serverless function: emails each website enquiry via Resend.
// Env vars (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY   from resend.com
//   LEAD_TO_EMAIL    where enquiries are sent
//   LEAD_FROM_EMAIL  optional, e.g. "Montblanc Website <leads@yourdomain.co.uk>" (needs a verified domain)
const esc = (s = "") => String(s).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const name = String(b.name || "").trim().slice(0, 120);
  const phone = String(b.phone || "").trim().slice(0, 40);
  const location = String(b.location || "").trim().slice(0, 80);
  if (!name || !phone || !location) return res.status(400).json({ error: "Missing fields" });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (!key || !to) return res.status(500).json({ error: "Email not configured" });

  const rows = [
    ["Name", name], ["Phone", phone], ["Location", location],
    ["Bathroom type", b.bathroom_type], ["Timeline", b.timeline], ["Notes", b.notes],
  ];
  const html = rows.map(([k, v]) => `<p><b>${k}:</b> ${esc(String(v || "Not provided").slice(0, 4000))}</p>`).join("");

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || "Montblanc Website <onboarding@resend.dev>",
      to: [to],
      subject: `New website enquiry from ${name}`,
      html,
    }),
  });
  if (!r.ok) return res.status(502).json({ error: "Email failed" });
  return res.status(200).json({ ok: true });
}
