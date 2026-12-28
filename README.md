# Aiskill Affiliate Studio (web mandiri)

Web mandiri untuk domain **aiskill.biz.id** — alamat browser tetap domain sendiri,
tidak redirect ke Muse.

## Isi
- `index.html` + `app.js` — halaman jualan, register/login (gmail.com & yahoo.com saja),
  **gate wajib klik link Shopee admin** (`https://s.shopee.co.id/8KsCp8aV6M`, akses 7 jam,
  tanpa kuis brand), produk viral Shopee/TikTok Shop snapshot data publik Des 2026,
  breakdown komisi, generator naskah unik per pengguna, produk saya, taktik platform, kalkulator.
- `api/narasi.js` — generator narasi AI opsional via OpenRouter.
  Isi `OPENROUTER_API_KEY` di Environment Variables Vercel untuk mengaktifkan
  (kunci gratis dari openrouter.ai). Tanpa kunci, frontend memakai generator unik bawaan.

## Catatan jujur
- Akun & data per pengguna saat ini tersimpan di browser perangkat masing-masing
  (localStorage, password ter-hash SHA-256 + salt). Untuk sinkron antar perangkat,
  tambahkan database cloud (mis. Neon/Upstash free tier) di langkah berikutnya.
- Komisi Shopee yang tampil adalah komisi dasar resmi 1,5%/0,5% maks Rp10.000
  di luar Komisi XTRA; TikTok Shop kisaran kategori berlabel estimasi.
- Harga produk adalah snapshot katalog Desember 2026, bisa berubah.
