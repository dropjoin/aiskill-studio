// Proxy video AI (BYOK): member memakai API key fal.ai miliknya sendiri.
// Key hanya diteruskan ke fal.ai untuk request ini, tidak disimpan/dilog server.
const MODEL = "fal-ai/kling-video/v2.5-turbo/pro/text-to-video";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const { action, key, prompt, duration, requestId, provider } = req.body || {};
  if (!key || typeof key !== "string" || key.length < 10)
    return res.status(400).json({ error: "API key belum diisi" });
  if (provider === "replicate") {
    const rh = { "Content-Type": "application/json", Authorization: "Bearer " + key };
    try {
      let r;
      if (action === "submit") {
        if (!prompt) return res.status(400).json({ error: "prompt kosong" });
        r = await fetch("https://api.replicate.com/v1/models/kwaivgi/kling-v2.5-turbo-pro/predictions", {
          method: "POST", headers: rh,
          body: JSON.stringify({ input: {
            prompt: String(prompt).slice(0, 2400), aspect_ratio: "9:16",
            duration: duration === "10" ? 10 : 5,
            negative_prompt: "blur, distort, low quality, watermark, deformed hands"
          }})
        });
      } else if ((action === "status" || action === "result") && requestId) {
        r = await fetch("https://api.replicate.com/v1/predictions/" + encodeURIComponent(requestId), { headers: rh });
      } else return res.status(400).json({ error: "action tidak dikenal" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return res.status(r.status).json({ error: j.detail || j.error || ("replicate_" + r.status) });
      const map = { succeeded: "COMPLETED", failed: "FAILED", canceled: "FAILED" };
      return res.status(200).json({
        request_id: j.id, status: map[j.status] || "IN_PROGRESS",
        video: j.output ? { url: Array.isArray(j.output) ? j.output[0] : j.output } : null
      });
    } catch (e) { return res.status(502).json({ error: "gagal menghubungi Replicate" }); }
  }
  const headers = { "Content-Type": "application/json", Authorization: "Key " + key };
  try {
    let r;
    if (action === "submit") {
      if (!prompt) return res.status(400).json({ error: "prompt kosong" });
      r = await fetch("https://queue.fal.run/" + MODEL, {
        method: "POST", headers,
        body: JSON.stringify({
          prompt: String(prompt).slice(0, 2400),
          duration: duration === "10" ? "10" : "5",
          aspect_ratio: "9:16",
          negative_prompt: "blur, distort, low quality, watermark, deformed hands",
          cfg_scale: 0.5
        })
      });
    } else if (action === "status" && requestId) {
      r = await fetch(`https://queue.fal.run/${MODEL}/requests/${encodeURIComponent(requestId)}/status`, { headers });
    } else if (action === "result" && requestId) {
      r = await fetch(`https://queue.fal.run/${MODEL}/requests/${encodeURIComponent(requestId)}`, { headers });
    } else {
      return res.status(400).json({ error: "action tidak dikenal" });
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(r.status).json({ error: j.detail || j.error || ("fal_" + r.status) });
    return res.status(200).json(j);
  } catch (e) {
    return res.status(502).json({ error: "gagal menghubungi fal.ai" });
  }
}
