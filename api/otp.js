/* OTP email untuk register.
   Butuh Environment Variables di Vercel:
   - RESEND_API_KEY : API key dari resend.com (free tier)
   - OTP_SECRET     : string acak panjang untuk tanda tangan token OTP
   - OTP_FROM       : pengirim, mis. "Aiskill <otp@aiskill.biz.id>"
                      (domain harus terverifikasi di Resend)
   Tanpa RESEND_API_KEY endpoint menjawab 503 otp_not_configured dan
   register tidak bisa selesai. Tidak ada kode yang dikarang. */
const crypto = require("crypto");

const TTL_MS = 10 * 60 * 1000; // kode berlaku 10 menit
const MAX_ATTEMPTS = 5;

function b64u(buf) { return Buffer.from(buf).toString("base64url"); }
function sign(payload, secret) {
  const body = b64u(JSON.stringify(payload));
  const sig = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return body + "." + sig;
}
function unsign(token, secret) {
  const [body, sig] = String(token || "").split(".");
  if (!body || !sig) return null;
  const expect = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  if (sig.length !== expect.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString()); }
  catch { return null; }
}
function codeHash(email, code, secret) {
  return crypto.createHmac("sha256", secret).update(email + ":" + code).digest("hex");
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const secret = process.env.OTP_SECRET;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.OTP_FROM || "Aiskill <onboarding@resend.dev>";
  const { action, email, code, token } = req.body || {};
  const em = String(email || "").trim().toLowerCase();
  if (!/^[^@\s]+@(gmail\.com|yahoo\.com)$/.test(em))
    return res.status(400).json({ error: "email_domain" });
  if (!secret) return res.status(503).json({ error: "otp_not_configured" });

  if (action === "send") {
    if (!apiKey && process.env.OTP_DEV_ECHO !== "1")
      return res.status(503).json({ error: "otp_not_configured" });
    const otp = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
    const payload = { email: em, h: codeHash(em, otp, secret),
                      exp: Date.now() + TTL_MS, attempts: 0 };
    if (apiKey) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [em],
          subject: otp + " adalah kode verifikasi Aiskill kamu",
          text: "Kode verifikasi Aiskill Affiliate Studio kamu: " + otp +
                "\nKode berlaku 10 menit. Jangan bagikan kode ini ke siapa pun." +
                "\nKalau kamu tidak merasa daftar, abaikan email ini."
        })
      });
      if (!r.ok) {
        const detail = await r.text().catch(() => "");
        console.error("resend_send_failed", r.status, detail.slice(0, 500));
        return res.status(502).json({ error: "send_failed",
          resendStatus: r.status, resendDetail: detail.slice(0, 300) });
      }
    }
    const out = { ok: true, token: sign(payload, secret), ttl: TTL_MS / 1000 };
    if (process.env.OTP_DEV_ECHO === "1") out.devCode = otp; // hanya untuk tes lokal
    return res.status(200).json(out);
  }

  if (action === "verify") {
    const p = unsign(token, secret);
    if (!p || p.email !== em) return res.status(400).json({ error: "token_invalid" });
    if (Date.now() > p.exp) return res.status(400).json({ error: "expired" });
    if (p.attempts >= MAX_ATTEMPTS) return res.status(429).json({ error: "too_many" });
    const ok = codeHash(em, String(code || "").trim(), secret) === p.h;
    if (!ok) {
      p.attempts += 1;
      return res.status(400).json({ error: "wrong_code",
        attemptsLeft: MAX_ATTEMPTS - p.attempts, token: sign(p, secret) });
    }
    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: "action" });
};
