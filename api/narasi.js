// Generator narasi AI opsional.
// Aktif hanya bila OPENROUTER_API_KEY diisi di Environment Variables Vercel
// (kunci gratis dari openrouter.ai). Tanpa kunci, endpoint balas 501 dan
// frontend memakai generator unik bawaan studio.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(501).json({ error: "ai_not_configured" });
  const p = req.body || {};
  const prompt = `Buat naskah promosi affiliate unik Bahasa Indonesia untuk produk "${p.name}" kategori ${p.cat}, platform ${p.platform}, gaya ${p.style}, durasi ${p.dur} detik${p.price ? ", harga sekitar Rp" + p.price : ""}. Naskah harus unik untuk kreator ${p.email || ""}, bukan bank konten, tanpa klaim medis/garansi/angka karangan. CTA ${p.platform === "TikTok" ? "keranjang kuning" : p.platform === "Shopee Video" ? "produk tertaut" : "link affiliate kreator " + (p.link || "")}. Balas HANYA JSON valid: {"angle":"...","hooks":["...","...","..."],"seg":[[0,5,"teks","visual"],[5,20,"teks","visual"],[20,35,"teks","visual"],[35,${p.dur || 45},"teks","visual"]],"caption":"...","tags":["#..."],"cta":"..."}`;
  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "nvidia/nemotron-3-ultra-550b-a55b:free",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.9, max_tokens: 1200
      })
    });
    if (!r.ok) return res.status(502).json({ error: "ai_upstream_" + r.status });
    const j = await r.json();
    const txt = j.choices?.[0]?.message?.content || "";
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) return res.status(502).json({ error: "ai_bad_output" });
    return res.status(200).json(JSON.parse(m[0]));
  } catch (e) {
    return res.status(502).json({ error: "ai_failed" });
  }
}
