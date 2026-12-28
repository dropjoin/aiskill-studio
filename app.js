"use strict";
const GATE_LINK = "https://s.shopee.co.id/8KsCp8aV6M";
const $ = id => document.getElementById(id);
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Snapshot produk data publik Des 2026 (CekDeal/LarisID/IndoSale/katalog Shopee).
   commissionPct null = tidak dipublikasikan sumber, dihitung dari aturan resmi/estimasi kategori. */
const PRODUCTS = [
 // Skincare / Kecantikan
 {name:"ELFORMULA Intensive Peeling Solution 35 gr",cat:"Skincare",platform:"Shopee",price:188000,sold:1400000,rating:4.9,pct:null,src:"CekDeal, katalog Shopee 22 Des 2026"},
 {name:"Glad2Glow Peeling Solution",cat:"Skincare",platform:"Shopee",price:45900,sold:1000000,rating:4.9,pct:null,src:"CekDeal, snapshot Des 2026"},
 {name:"MS GLOW Paket Skincare",cat:"Skincare",platform:"Shopee",price:263000,sold:951000,rating:4.9,pct:null,src:"CekDeal, snapshot Des 2026"},
 {name:"The Originote Hyalu-C Serum",cat:"Skincare",platform:"Shopee",price:38000,sold:747000,rating:4.9,pct:null,src:"CekDeal, snapshot Des 2026"},
 {name:"Glad2Glow Bundle 7in1 Skincare",cat:"Skincare",platform:"Shopee",price:184900,sold:721000,rating:4.9,pct:null,src:"CekDeal, snapshot Des 2026"},
 {name:"YOU AcnePlus Spot Care",cat:"Skincare",platform:"Shopee",price:45396,sold:623000,rating:4.8,pct:null,src:"CekDeal, snapshot Des 2026"},
 {name:"ELFORMULA Bundle 2in1 Peeling + CeraHydro Barrier",cat:"Skincare",platform:"Shopee",price:189000,sold:95600,rating:4.91,pct:null,src:"LarisID, snapshot 7 Des 2026"},
 // Bayi
 {name:"Sweety Silver Pants Cloud Soft Popok Bayi",cat:"Bayi",platform:"Shopee",price:29999,sold:402934,rating:4.88,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Baby Happy Body Fit Pants Paket 2 Ball Popok Bayi",cat:"Bayi",platform:"Shopee",price:77999,sold:339999,rating:4.9,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Sweety Silver Soft Cloud Pants Perekat Popok Bayi",cat:"Bayi",platform:"Shopee",price:46000,sold:197264,rating:4.89,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"MamyPoko Pants Tidak Gembung Popok Bayi",cat:"Bayi",platform:"Shopee",price:43300,sold:57860,rating:4.85,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"MamyPoko X-tra Kering NB-S44 Popok Newborn",cat:"Bayi",platform:"Shopee",price:49941,sold:133981,rating:4.91,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Makuku Popok Bayi",cat:"Bayi",platform:"Shopee",price:50600,sold:50000,rating:4.9,pct:null,src:"LarisID, snapshot Des 2026"},
 // Fashion / jilbab
 {name:"Alsha Bergo Kalea Jilbab Instan",cat:"Fashion",platform:"TikTok Shop",price:15983,sold:47000,rating:4.9,pct:10,src:"TokConnect, periode 17-23 Des 2026"},
 {name:"Bergo Instan Naykila Two Tone Jilbab Rayon Viscose",cat:"Fashion",platform:"Shopee",price:26900,sold:10000,rating:4.9,pct:null,src:"Katalog Shopee 12 Des 2026"},
 {name:"Segi Empat Paris Premium Anti Letoy Jilbab Hijab",cat:"Fashion",platform:"Shopee",price:21991,sold:202323,rating:4.83,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Elzatta Hijab Segiempat Scarf Polycotton Obelia",cat:"Fashion",platform:"Shopee",price:30000,sold:189862,rating:4.86,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Jilbab Bella Square Segi Empat Hijab",cat:"Fashion",platform:"Shopee",price:10649,sold:298244,rating:4.63,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Syla Hijab Segi Empat Voal Premium Jilbab Motif",cat:"Fashion",platform:"Shopee",price:33500,sold:12900,rating:4.9,pct:null,src:"Katalog Shopee 28 Des 2026"},
 {name:"Bergo Avelia Twotone Instan Jilbab Bandana Viscose",cat:"Fashion",platform:"Shopee",price:51749,sold:10000,rating:4.9,pct:null,src:"Katalog Shopee 12 Des 2026"},
 {name:"Pashmina Printing Motif Ceruty Babydoll Jilbab",cat:"Fashion",platform:"Shopee",price:54900,sold:10000,rating:4.8,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Scarf Segi Empat Premium Voile Polycotton JEYLA Jilbab",cat:"Fashion",platform:"Shopee",price:125000,sold:1000,rating:4.9,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Midi Dress Livina",cat:"Fashion",platform:"Shopee",price:95000,sold:10000,rating:4.8,pct:null,src:"IndoSale, snapshot Des 2026"},
 {name:"Setelan Kulot Jumbo Wanita",cat:"Fashion",platform:"Shopee",price:84000,sold:10000,rating:4.8,pct:null,src:"IndoSale, snapshot Des 2026"},
 {name:"Jeans Cutbray ELENA Wanita",cat:"Fashion",platform:"Shopee",price:79000,sold:10000,rating:4.8,pct:null,src:"IndoSale, snapshot Des 2026"},
 // Dapur
 {name:"Philips Airfryer NA120/00 4.2L Low Watt",cat:"Dapur",platform:"Shopee",price:999000,sold:10000,rating:4.9,pct:null,elek:true,src:"Katalog Shopee 23 Nov 2026"},
 {name:"HAN RIVER Air Fryer 3.5L 500 Watt Low Power",cat:"Dapur",platform:"Shopee",price:329000,sold:10000,rating:4.8,pct:null,elek:true,src:"Katalog Shopee 21 Nov 2026"},
 {name:"LUNALIFE Mini Food Chopper Bumbu Kapsul 700ml",cat:"Dapur",platform:"Shopee",price:110000,sold:10000,rating:4.8,pct:null,elek:true,src:"Katalog Shopee 21 Nov 2026"},
 {name:"Panci Listrik Serbaguna",cat:"Dapur",platform:"Shopee",price:47900,sold:10000,rating:4.7,pct:null,elek:true,src:"LarisID, snapshot Des 2026"},
 {name:"HAN RIVER Rice Cooker",cat:"Dapur",platform:"Shopee",price:219000,sold:10000,rating:4.8,pct:null,elek:true,src:"LarisID, snapshot Des 2026"},
 {name:"ANGOLA Rak Piring Dapur",cat:"Dapur",platform:"Shopee",price:51900,sold:10000,rating:4.7,pct:null,src:"LarisID, snapshot Des 2026"},
 // Gadget / Elektronik
 {name:"Anker Soundcore R50i NC Earbuds ANC",cat:"Gadget",platform:"Shopee",price:297000,sold:80557,rating:4.93,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Baseus BP1 Pro TWS Adaptive ANC",cat:"Gadget",platform:"Shopee",price:379000,sold:24707,rating:4.94,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"ACOME TWS ENC ANC Bluetooth Earphone",cat:"Gadget",platform:"Shopee",price:159900,sold:24281,rating:4.83,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"HUAWEI FreeBuds SE 4 ANC TWS",cat:"Gadget",platform:"Shopee",price:438000,sold:16690,rating:4.95,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"UltraPods TWS Earbuds Bluetooth",cat:"Gadget",platform:"Shopee",price:28130,sold:60000,rating:4.7,pct:null,elek:true,src:"LarisID, snapshot Des 2026"},
 {name:"Redmi Buds 6 Play TWS",cat:"Gadget",platform:"Shopee",price:149000,sold:10000,rating:4.8,pct:null,elek:true,src:"Katalog Shopee Des 2026"},
 // Otomotif
 {name:"Cover Motor DRACCO Anti Air",cat:"Otomotif",platform:"Shopee",price:97500,sold:10000,rating:4.8,pct:null,src:"LarisID, snapshot Des 2026"},
 {name:"Lampu RTD M11Z Motor LED",cat:"Otomotif",platform:"Shopee",price:128000,sold:10000,rating:4.8,pct:null,src:"LarisID, snapshot Des 2026"},
 {name:"Holder HP Motor Tangkai Panjang Besi",cat:"Otomotif",platform:"Shopee",price:50000,sold:5000,rating:4.8,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Kaliper Cakram Belakang KLX150 Nissin Set Breket",cat:"Otomotif",platform:"Shopee",price:209100,sold:4000,rating:4.9,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Helm Half Face SNI",cat:"Otomotif",platform:"Shopee",price:250000,sold:10000,rating:4.8,pct:null,src:"Kisaran listing Shopee 14 Des 2026"},
 // Pancing (hobi, masuk Gadget? kategori sendiri via kata kunci)
 {name:"Joran Spinning Paradise II Power Nano Fiber Pancing",cat:"Otomotif",platform:"Shopee",price:198850,sold:13968,rating:4.8,pct:null,kw:"pancing joran reel senar kail umpan",src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Set Joran Pancing UL Ultralight Fiber Solid Ajiro Sakura",cat:"Otomotif",platform:"Shopee",price:92300,sold:12137,rating:4.32,pct:null,kw:"pancing joran reel senar kail umpan",src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Joran Pancing UL Ultralight AJIRO SAKURA Fiber Solid",cat:"Otomotif",platform:"Shopee",price:84550,sold:5366,rating:4.3,pct:null,kw:"pancing joran reel senar kail umpan",src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"KAGAWA Set Alat Pancing Sambung Dua Fiber Solid",cat:"Otomotif",platform:"Shopee",price:63386,sold:5541,rating:4.53,pct:null,kw:"pancing joran reel senar kail umpan",src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Sougayilang Set Alat Pancing Lengkap Joran UL Carbon",cat:"Otomotif",platform:"Shopee",price:98940,sold:10000,rating:4.7,pct:null,kw:"pancing joran reel senar kail umpan",src:"Katalog Shopee Des 2026"},
 {name:"Joran Tegek Shimano Borderless GLA Full Carbon Pancing",cat:"Otomotif",platform:"Shopee",price:243354,sold:356,rating:4.8,pct:null,kw:"pancing joran tegek reel senar kail",src:"Katalog Shopee Des 2026"},
];
const CAT_COLOR = {Skincare:"#e84393",Bayi:"#f59e0b",Fashion:"#7c4dff",Dapur:"#e67e22",Gadget:"#0e7c86",Otomotif:"#334155"};
const TIKTOK_RANGE = {Skincare:[6,14],Bayi:[6,14],Dapur:[6,14],Fashion:[6,13],Gadget:[1,14],Otomotif:[1,14]};

function commission(p){
  if(p.pct != null) return {pct:p.pct, rp:p.price*p.pct/100, label:p.pct+"% (dari sumber data)", est:false};
  if(p.platform === "Shopee"){
    const pct = p.elek ? 0.5 : 1.5;
    return {pct, rp:Math.min(10000, p.price*pct/100),
      label:"Komisi dasar Shopee resmi "+String(pct).replace(".",",")+"% maks Rp10.000, di luar Komisi XTRA penjual (cek di Shopee Affiliate)", est:true};
  }
  const r = TIKTOK_RANGE[p.cat] || [5,20];
  const mid = (r[0]+r[1])/2;
  return {pct:mid, rp:p.price*mid/100,
    label:"Estimasi kisaran kategori TikTok Shop "+r[0]+"–"+r[1]+"% (cek angka pasti di keranjang kuning)", est:true};
}

/* ---------- akun lokal (per perangkat) ---------- */
const LS = {get(k,d){try{return JSON.parse(localStorage.getItem(k)) ?? d}catch{return d}}, set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
async function hashPw(pw, salt){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt+":"+pw));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
let mode = "register";
let session = LS.get("aiskill-session", null); // {email}
function users(){ return LS.get("aiskill-users", {}); }
function saveUsers(u){ LS.set("aiskill-users", u); }
function me(){ return session ? users()[session.email] : null; }
/* Gate per kunjungan: akun ke-login otomatis dari sesi tersimpan, tapi
   studio terkunci lagi setiap web dibuka/direload. Unlock hanya hidup di
   memori halaman ini, tidak disimpan. Klik Shopee wajib sekali per
   kunjungan, menyatu dengan klik "Mulai gratis" / daftar / masuk studio,
   tanpa layar gerbang terpisah dan tanpa kuis. */
let unlocked = false;
let shopeeClickedThisVisit = false;
function gateOk(){ return unlocked && !!me(); }
function openShopeeTab(){
  window.open(GATE_LINK, "_blank", "noopener");
  shopeeClickedThisVisit = true;
}
function ensureShopeeClick(){
  if(!shopeeClickedThisVisit) openShopeeTab();
}
function render(){
  const u = me();
  $("who").textContent = u ? u.email : "";
  $("btnAuth").classList.toggle("hidden", !!u);
  $("btnOut").classList.toggle("hidden", !u);
  $("landing").classList.toggle("hidden", !!u);
  $("gate").classList.toggle("hidden", !(u && !gateOk()));
  if(u && !gateOk()) $("gateName").textContent = u.name ? ", "+u.name.split(" ")[0] : "";
  $("studio").classList.toggle("hidden", !(u && gateOk()));
  if(u && gateOk()){
    $("accInfo").textContent = u.name+" · "+u.email+" · akses terbuka untuk kunjungan ini";
    $("myLink").value = u.affiliateLink || "";
    renderProducts(); renderManual(); renderHistory(); calc();
  }
}
$("tabReg").onclick = () => setMode("register");
$("tabLogin").onclick = () => setMode("login");
function setMode(m){
  mode = m;
  $("tabReg").classList.toggle("on", m==="register");
  $("tabLogin").classList.toggle("on", m==="login");
  $("fName").classList.toggle("hidden", m==="login");
  $("btnSubmitAuth").textContent = m==="register" ? "Daftar & mulai gratis" : "Masuk ke studio";
  $("authErr").textContent = "";
  $("otpBox").classList.add("hidden");
}
function goAuth(m){
  ensureShopeeClick();
  setMode(m);
  document.getElementById("daftar").scrollIntoView({behavior:"smooth"});
  setTimeout(() => $(m==="register" ? "inName" : "inEmail").focus({preventScroll:true}), 450);
}
$("btnStart").onclick = () => goAuth("register");
$("btnAuth").onclick = () => goAuth("login");
$("btnOut").onclick = () => { session = null; unlocked = false; shopeeClickedThisVisit = false; LS.set("aiskill-session", null); render(); window.scrollTo(0,0); };
$("btnSubmitAuth").onclick = async () => {
  const email = $("inEmail").value.trim().toLowerCase();
  const pw = $("inPass").value;
  const name = $("inName").value.trim();
  const err = m => $("authErr").textContent = m;
  if(!/^[^@\s]+@(gmail\.com|yahoo\.com)$/.test(email))
    return err("Hanya email gmail.com dan yahoo.com yang diterima. Email generator/disposable dan domain lain ditolak.");
  if(pw.length < 8) return err("Password minimal 8 karakter.");
  if(mode === "register" && !name) return err("Isi nama dulu ya.");
  /* Klik Shopee wajib: kalau belum terjadi di klik "Mulai gratis",
     terjadi sekarang di klik yang sama, sebelum proses async. */
  ensureShopeeClick();
  const u = users();
  if(mode === "register"){
    if(u[email]) return err("Email ini sudah terdaftar, silakan masuk.");
    /* Register wajib OTP email: akun baru aktif setelah kode benar. */
    pendingReg = {name, email, pw};
    await sendOtp();
    return;
  }
  if(!u[email]) return err("Email belum terdaftar, daftar dulu ya.");
  if(u[email].pw !== await hashPw(pw, u[email].salt)) return err("Password salah.");
  session = {email}; LS.set("aiskill-session", session);
  unlocked = true;
  render(); window.scrollTo(0,0);
};
/* ---------- OTP email untuk register ---------- */
let pendingReg = null, otpToken = null, resendTimer = null;
async function sendOtp(){
  if(!pendingReg) return;
  $("otpErr").textContent = "";
  $("btnSubmitAuth").textContent = "Mengirim kode...";
  try{
    const r = await fetch("/api/otp", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({action:"send", email: pendingReg.email})});
    const j = await r.json().catch(()=>({}));
    if(!r.ok){
      $("authErr").textContent = j.error === "otp_not_configured"
        ? "Pendaftaran lagi disiapkan admin, coba lagi nanti ya. Yang sudah punya akun tetap bisa masuk."
        : "Kode gagal terkirim, coba lagi sebentar lagi.";
      return;
    }
    otpToken = j.token;
    if(j.devCode) window.__devOtp = j.devCode; // hanya muncul di mode tes lokal
    $("otpBox").classList.remove("hidden");
    $("otpInfo").textContent = "Kami kirim kode 6 angka ke "+pendingReg.email+". Kode berlaku 10 menit, cek juga folder spam.";
    $("inOtp").value = ""; $("inOtp").focus();
    startResendCooldown();
  }catch(e){
    $("authErr").textContent = "Kode gagal terkirim, cek koneksi lalu coba lagi.";
  }finally{
    $("btnSubmitAuth").textContent = "Daftar & mulai gratis";
  }
}
function startResendCooldown(){
  let left = 60;
  const b = $("btnResendOtp");
  b.disabled = true; b.textContent = "Kirim ulang kode ("+left+" dtk)";
  clearInterval(resendTimer);
  resendTimer = setInterval(() => {
    left -= 1;
    if(left <= 0){ clearInterval(resendTimer); b.disabled = false; b.textContent = "Kirim ulang kode"; }
    else b.textContent = "Kirim ulang kode ("+left+" dtk)";
  }, 1000);
}
$("btnResendOtp").onclick = () => sendOtp();
$("btnVerifyOtp").onclick = async () => {
  if(!pendingReg || !otpToken) return;
  const code = $("inOtp").value.trim();
  if(!/^\d{6}$/.test(code)) return $("otpErr").textContent = "Masukkan kode 6 angka dari email kamu.";
  $("btnVerifyOtp").textContent = "Memverifikasi...";
  try{
    const r = await fetch("/api/otp", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({action:"verify", email: pendingReg.email, code, token: otpToken})});
    const j = await r.json().catch(()=>({}));
    if(!r.ok){
      if(j.token) otpToken = j.token;
      $("otpErr").textContent =
        j.error === "expired" ? "Kode sudah kedaluwarsa, kirim ulang kode baru." :
        j.error === "too_many" ? "Terlalu banyak percobaan salah, kirim ulang kode baru." :
        "Kode salah"+(j.attemptsLeft != null ? ", sisa percobaan "+j.attemptsLeft : "")+".";
      return;
    }
    const {name, email, pw} = pendingReg;
    const u = users();
    const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");
    u[email] = {name, email, salt, pw: await hashPw(pw,salt), affiliateLink:"", manual:[], history:[]};
    saveUsers(u);
    pendingReg = null; otpToken = null;
    $("otpBox").classList.add("hidden");
    session = {email}; LS.set("aiskill-session", session);
    unlocked = true;
    render(); window.scrollTo(0,0);
  }catch(e){
    $("otpErr").textContent = "Verifikasi gagal, cek koneksi lalu coba lagi.";
  }finally{
    $("btnVerifyOtp").textContent = "Verifikasi & masuk studio";
  }
};
/* ---------- Kunjungan ulang: akun otomatis masuk, sekali klik membuka studio ---------- */
$("btnGate").onclick = () => {
  openShopeeTab();
  unlocked = true;
  render(); window.scrollTo(0,0);
};
$("btnSaveLink").onclick = () => {
  const u = users(); u[session.email].affiliateLink = $("myLink").value.trim(); saveUsers(u);
  $("linkOk").textContent = "Tersimpan. Link ini otomatis masuk ke naskah kamu.";
};

/* ---------- produk ---------- */
const CATS = ["Semua","Bayi","Dapur","Skincare","Fashion","Gadget","Otomotif"];
let activeCat = "Semua";
$("cats").innerHTML = CATS.map(c=>`<button class="chip${c==="Semua"?" on":""}" data-cat="${c}">${c}</button>`).join("");
$("cats").onclick = e => {
  const b = e.target.closest("[data-cat]"); if(!b) return;
  activeCat = b.dataset.cat;
  document.querySelectorAll("#cats .chip").forEach(x=>x.classList.toggle("on", x===b));
  renderProducts();
};
const FASHION="fashion dress kulot jeans jilbab hijab bergo pashmina setelan";
const SYN = {bayi:"popok bayi",pampers:"popok",popok:"popok bayi",anak:"popok bayi",mainan:"popok bayi fashion",
  ibu:"popok bayi fashion jilbab",mama:"popok bayi fashion jilbab",bunda:"popok bayi fashion jilbab",
  jilbab:"jilbab hijab bergo pashmina",hijab:"jilbab hijab bergo pashmina",bergo:"bergo jilbab hijab",
  baju:FASHION,pakaian:FASHION,kaos:FASHION,kemeja:FASHION,dress:FASHION,gamis:FASHION,rok:FASHION,
  celana:FASHION,jeans:"jeans kulot fashion",kulot:"kulot fashion",setelan:"setelan kulot fashion",
  wanita:FASHION,cewek:FASHION,perempuan:FASHION,sepatu:FASHION,sandal:FASHION,tas:FASHION,
  jam:"gadget fashion",dompet:FASHION,fashion:FASHION,
  pancing:"pancing joran reel senar kail umpan tegek",ikan:"pancing joran",joran:"joran pancing",
  skincare:"skincare serum peeling wajah",wajah:"skincare serum peeling",kulit:"skincare serum peeling",
  serum:"serum skincare",jerawat:"skincare acne spot",glowing:"skincare serum peeling",
  dapur:"dapur air fryer chopper panci rice cooker rak",masak:"dapur air fryer panci rice cooker",
  panci:"panci dapur",makan:"dapur air fryer rice cooker",
  gadget:"tws earbuds headset gadget",hp:"gadget tws earbuds holder",handphone:"gadget tws earbuds holder",
  laptop:"gadget tws earbuds",komputer:"gadget tws earbuds",elektronik:"gadget dapur tws air fryer",
  earphone:"tws earbuds headset",headset:"tws earbuds",musik:"tws earbuds",
  motor:"motor helm holder cover lampu",helm:"helm motor",otomotif:"motor helm holder pancing"};
function expandTerms(raw){
  const out = new Set();
  raw.split(/\s+/).filter(Boolean).forEach(tok => {
    out.add(tok);
    if(SYN[tok]) SYN[tok].split(/\s+/).forEach(t => out.add(t));
    else if(tok.length >= 3) Object.keys(SYN).forEach(k => {
      if(k.startsWith(tok)) SYN[k].split(/\s+/).forEach(t => out.add(t));
    });
  });
  return [...out];
}
function shopLink(p){
  const kw = encodeURIComponent(p.name);
  return p.platform === "TikTok Shop"
    ? {url:"https://www.tiktok.com/search?q="+kw, label:"Lihat di TikTok"}
    : {url:"https://shopee.co.id/search?keyword="+kw, label:"Lihat di Shopee"};
}
$("q").oninput = () => {
  if($("q").value.trim() && activeCat !== "Semua"){
    activeCat = "Semua";
    document.querySelectorAll("#cats .chip").forEach(x=>x.classList.toggle("on", x.dataset.cat==="Semua"));
  }
  renderProducts();
};
$("sort").onchange = renderProducts; $("plat").onchange = renderProducts;

function filtered(){
  const raw = $("q").value.trim().toLowerCase();
  const terms = raw ? expandTerms(raw) : [];
  let list = PRODUCTS.map(p => ({...p, kom: commission(p)}));
  list = list.filter(p => p.kom.rp >= 500); // anti komisi receh
  if(activeCat !== "Semua") list = list.filter(p => p.cat === activeCat);
  if($("plat").value) list = list.filter(p => p.platform === $("plat").value);
  if(terms.length) list = list.filter(p => {
    const hay = (p.name+" "+p.cat+" "+(p.kw||"")).toLowerCase();
    return terms.some(t => hay.includes(t));
  });
  const s = $("sort").value;
  list.sort((a,b) => s==="komisi" ? b.kom.rp-a.kom.rp : s==="persen" ? b.kom.pct-a.kom.pct : b.sold-a.sold);
  return list;
}
function card(p){
  const c = CAT_COLOR[p.cat] || "#ee4d2d";
  return `<div class="card prod">
    <div class="avatar" style="background:linear-gradient(135deg,${c},${c}bb)">${{Bayi:"🍼",Dapur:"🍳",Skincare:"✨",Fashion:"👗",Gadget:"🎧",Otomotif:"🛵"}[p.cat]||"🛍️"}</div>
    <div class="meta">${esc(p.cat)} · ${esc(p.platform)}</div>
    <div class="pname">${esc(p.name)}</div>
    <div class="kombox">
      <div class="komisi">${rp(p.kom.rp)}<span class="small"> /penjualan</span></div>
      <div class="small">${esc(p.kom.label)}</div>
    </div>
    <div class="prow"><span>Harga snapshot</span><b>${rp(p.price)}</b></div>
    <div class="prow"><span>Terjual/ulasan</span><b>${p.sold.toLocaleString("id-ID")} · ★ ${p.rating}</b></div>
    <div class="psrc">Sumber: ${esc(p.src)}. Cek harga terbaru sebelum posting.</div>
    <a class="btn small teal" href="${shopLink(p).url}" target="_blank" rel="noopener" style="width:100%">🛍️ ${shopLink(p).label}</a>
    <div class="pbtns">
      <button class="btn small ghost" data-break="${esc(p.name)}">Breakdown</button>
      <button class="btn small" data-script="${esc(p.name)}">Buat naskah</button>
    </div></div>`;
}
function renderProducts(){
  const list = filtered();
  const shopee = PRODUCTS.filter(p=>p.platform==="Shopee").length;
  $("prodInfo").textContent = PRODUCTS.length+" produk snapshot ("+shopee+" Shopee, "+(PRODUCTS.length-shopee)+" TikTok Shop), data publik Desember 2026. Ketik kata kunci apa pun, hasil langsung keluar dari data tersimpan.";
  const all = PRODUCTS.map(p=>({...p,kom:commission(p)})).filter(p=>p.kom.rp>=500);
  const byPct = [...all].sort((a,b)=>b.kom.pct-a.kom.pct)[0];
  const byRp = [...all].sort((a,b)=>b.kom.rp-a.kom.rp)[0];
  const bySold = [...all].sort((a,b)=>b.sold-a.sold)[0];
  $("highlights").innerHTML = [
    ["Komisi % terbesar", byPct], ["Komisi Rp terbesar/penjualan", byRp], ["Paling viral/terlaris", bySold]
  ].map(([t,p])=>`<div class="card hl"><div class="meta">${t}</div>
    <div class="pname">${esc(p.name)}</div>
    <div class="komisi">${rp(p.kom.rp)}<span class="small"> · ${String(p.kom.pct).replace(".",",")}%${p.kom.est?" (estimasi)":""}</span></div>
    <div class="small">${p.sold.toLocaleString("id-ID")} terjual/ulasan · ${esc(p.platform)}</div>
    <a class="btn small teal" href="${shopLink(p).url}" target="_blank" rel="noopener" style="margin-top:auto">🛍️ ${shopLink(p).label}</a></div>`).join("");
  /* saat mencari, highlight disembunyikan biar hasil langsung kelihatan */
  $("highlights").classList.toggle("hidden", !!$("q").value.trim());
  $("products").innerHTML = list.map(card).join("");
  if(list.length){ $("emptyMsg").innerHTML = ""; }
  else{
    const q = $("q").value.trim();
    $("emptyMsg").innerHTML = `Belum ada produk rekomendasi untuk “${esc(q)}” di data saat ini. ` +
      `Produk dengan estimasi komisi di bawah Rp500 memang tidak kami rekomendasikan. ` +
      `Coba kata yang lebih umum, misalnya: ` +
      ["baju","bayi","pancing","jilbab","skincare","dapur","gadget","motor"].map(w =>
        `<button class="chip" data-q="${w}" style="margin:2px">${w}</button>`).join("");
  }
}
$("emptyMsg").onclick = e => {
  const b = e.target.closest("[data-q]"); if(!b) return;
  $("q").value = b.dataset.q; $("q").dispatchEvent(new Event("input"));
};
$("products").onclick = e => {
  const b = e.target.closest("[data-break],[data-script]"); if(!b) return;
  const p = PRODUCTS.find(x => x.name === (b.dataset.break || b.dataset.script)); if(!p) return;
  if(b.dataset.script){
    $("gName").value = p.name; $("gPrice").value = p.price;
    $("gCat").value = ["Skincare","Bayi","Dapur","Fashion","Gadget","Otomotif"].includes(p.cat) ? p.cat : "Lainnya";
    $("gPlat").value = p.platform === "TikTok Shop" ? "TikTok" : "Shopee Video";
    switchTab("generator"); return;
  }
  const k = commission(p);
  const angle = {
    Skincare:"Tunjukkan masalah kulit di kamera, demo pemakaian, hasil terasa setelah bilas. Jangan klaim medis.",
    Bayi:"Fokus ke anti bocor dan tidur nyenyak. Demo daya serap pakai air berwarna biar visual.",
    Fashion:"Try-on beberapa warna, tunjukkan bahan jatuh dan tidak menerawang di cahaya terang.",
    Dapur:"Masak satu menu simpel tanpa minyak berlebih, tunjukkan hasil akhir dan hemat listriknya.",
    Gadget:"Tes suara dan mikrofon langsung, bandingkan dengan harga. Jujur soal baterai.",
    Otomotif:"Pasang langsung di motor, tunjukkan sebelum-sesudah dan kemudahan pasangnya."
  }[p.cat] || "Demo pemakaian nyata, sebut manfaat utama, tutup dengan CTA platform.";
  $("modalBody").innerHTML = `<h3>${esc(p.name)}</h3>
    <p class="small">${esc(p.cat)} · ${esc(p.platform)} · Sumber: ${esc(p.src)}</p>
    <p>Harga snapshot: <b>${rp(p.price)}</b><br>
    Estimasi komisi: <b class="komisi">${rp(k.rp)}/penjualan</b><br>
    <span class="small">${esc(k.label)}</span><br>
    Terjual/ulasan: <b>${p.sold.toLocaleString("id-ID")}</b> · Rating ★ ${p.rating}</p>
    <p><b>Angle konten:</b> ${esc(angle)}</p>
    <p><b>Risiko:</b> harga promo bisa berubah, komisi XTRA/keranjang kuning bisa beda dari estimasi. Verifikasi sebelum rekam, jangan janjikan hasil ke penonton.</p>
    <button class="btn" id="mScript" style="width:100%">Buat naskah produk ini</button>`;
  $("modal").classList.remove("hidden");
  $("mScript").onclick = () => { $("modal").classList.add("hidden");
    document.querySelector(`[data-script="${CSS.escape(p.name)}"]`)?.click(); };
};
$("btnCloseModal").onclick = () => $("modal").classList.add("hidden");
$("modal").onclick = e => { if(e.target === $("modal")) $("modal").classList.add("hidden"); };

/* ---------- tabs ---------- */
function switchTab(t){
  document.querySelectorAll("#tabs .chip").forEach(x=>x.classList.toggle("on", x.dataset.tab===t));
  ["produk","generator","saya","taktik","kalkulator"].forEach(x =>
    $("tab-"+x).classList.toggle("hidden", x!==t));
}
$("tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if(b) switchTab(b.dataset.tab); };

/* ---------- generator naskah unik ---------- */
$("gDur").oninput = () => $("gDurVal").textContent = $("gDur").value;
function rng(seed){ let s = seed >>> 0; return () => (s = (s*1664525 + 1013904223) >>> 0) / 4294967296; }
function pick(r, arr){ return arr[Math.floor(r()*arr.length)]; }
function generateLocal(p){
  const seedStr = p.email+"|"+p.name+"|"+p.platform+"|"+p.style+"|"+Date.now()+"|"+Math.random();
  let seed = 0; for(const ch of seedStr) seed = (seed*31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(seed);
  const priceTxt = p.price ? "harganya sekitar "+rp(p.price)+" (cek harga terbaru ya)" : "cek harga terbarunya di produk tertaut";
  const cta = p.platform==="TikTok" ? "Klik keranjang kuning di bawah sebelum kehabisan."
    : p.platform==="Shopee Video" ? "Klik produk tertaut di video ini, cek harga terbaru dan vouchernya."
    : "Link-nya aku taruh di "+(p.link ? p.link : "bio/komentar, pakai link affiliate kamu sendiri")+".";
  const hooks = [
    `Stop scroll dulu, ${p.name} ini yang lagi rame dibahas.`,
    `Aku kira biasa aja, ternyata ${p.name} beda cerita.`,
    `Kalau kamu lagi cari ${p.cat.toLowerCase()} yang masuk akal, dengerin ini dulu.`,
    `Jangan beli ${p.cat.toLowerCase()} sebelum lihat yang satu ini.`,
    `Ini alasan kenapa ${p.name} laris banget belakangan ini.`];
  const opens = [
    "Awalnya aku skeptis, soalnya yang kayak gini udah banyak banget.",
    "Jujur ya, aku tipe yang mikir dua kali sebelum checkout.",
    "Kemarin ada yang nanya terus soal ini, akhirnya aku coba sendiri.",
    "Aku bandingin beberapa pilihan, dan yang ini paling masuk akal buatku."];
  const mids = [
    "Yang kerasa beda itu di pemakaian hariannya, simpel dan nggak ribet.",
    "Bahannya terasa niat, bukan yang asal jadi.",
    "Buat harga segini, hasilnya di luar ekspektasi aku.",
    "Dipakai tiap hari pun tetap nyaman, itu poin pentingnya."];
  const warns = [
    "Tapi tetap sesuaikan sama kebutuhanmu, jangan cuma ikut-ikutan.",
    "Hasil tiap orang bisa beda, jadi cek dulu detail produknya.",
    "Stok dan promo bisa berubah, jadi jangan tunda kalau memang butuh."];
  const styleLine = {
    "Ibu-ibu rumahan":"Buat ibu-ibu di rumah, ini ngebantu banget ngurangin drama harian.",
    "Cowok to the point":"Singkatnya: fungsi dapat, harga masuk, nggak pakai drama.",
    "Review jujur":"Kekurangannya tetap aku sebut: cek varian dan ongkir sebelum checkout.",
    "Storytelling":"Ceritanya mulai dari kejadian kecil di rumah yang bikin aku cari solusi ini.",
    "Santai kayak ngobrol":"Santai aja, ini bukan iklan lebay, ini pengalaman aku sendiri."
  }[p.style] || "";
  const d = p.dur;
  const seg = [
    [0, Math.max(3,Math.round(d*0.12)), pick(r,hooks), "Wajah ke kamera, produk di tangan, teks hook besar di layar"],
    [Math.max(3,Math.round(d*0.12)), Math.round(d*0.4), pick(r,opens)+" "+styleLine, "Tunjukkan masalah sehari-hari yang produk ini selesaikan"],
    [Math.round(d*0.4), Math.round(d*0.75), pick(r,mids)+" Soal harga, "+priceTxt+".", "Demo pemakaian nyata, close-up detail produk"],
    [Math.round(d*0.75), d, pick(r,warns)+" "+cta, "Senyum ke kamera, arahkan tangan ke tombol produk/link"]
  ];
  const tags = ["#affiliate","#racunshopee","#tiktokshop","#"+p.cat.toLowerCase().replace(/\s/g,""),"#reviewjujur","#fyp"];
  return {angle: pick(r,["Masalah sehari-hari","Tes jujur","Sebelum-sesudah","Hitung hemat","Tiga alasan"]),
    hooks: [pick(r,hooks), pick(r,hooks), pick(r,hooks)].filter((v,i,a)=>a.indexOf(v)===i),
    seg, caption: hooks[0]+" "+cta, tags, cta};
}
$("btnGen").onclick = async () => {
  const name = $("gName").value.trim();
  if(!name) return $("genErr").textContent = "Isi nama produk dulu ya.";
  $("genErr").textContent = "";
  const u = me();
  const payload = {name, cat:$("gCat").value, price:Number($("gPrice").value)||0,
    platform:$("gPlat").value, style:$("gStyle").value, dur:Number($("gDur").value),
    email:u.email, link:u.affiliateLink||""};
  $("btnGen").textContent = "Membuat naskah unik...";
  let out = null, via = "generator unik studio";
  try{
    const res = await fetch("/api/narasi", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify(payload)});
    if(res.ok){ const j = await res.json(); if(j && j.seg) { out = j; via = "AI"; } }
  }catch(e){}
  if(!out) out = generateLocal(payload);
  $("btnGen").textContent = "Buat naskah unik saya";
  const text = "Angle: "+out.angle+"\n\nHook:\n"+out.hooks.map(h=>"- "+h).join("\n")+
    "\n\nNaskah:\n"+out.seg.map(s=>`[${s[0]}-${s[1]} dtk] ${s[2]}\n  Visual: ${s[3]}`).join("\n")+
    "\n\nCaption: "+out.caption+"\n"+out.tags.join(" ")+"\n\nCTA: "+out.cta;
  $("genOut").innerHTML = `<p class="small">Dibuat via ${via}, khusus untuk ${esc(u.email)} · ${new Date().toLocaleString("id-ID")}. Naskah ini tidak dibagikan ke member lain.</p>
    <pre id="genText">${esc(text)}</pre>
    <button class="btn small teal" id="btnCopy">Salin naskah</button>`;
  $("btnCopy").onclick = () => navigator.clipboard.writeText(text);
  const users2 = users();
  users2[session.email].history = [{name, platform:payload.platform, style:payload.style, text, at:Date.now()},
    ...(users2[session.email].history||[])].slice(0,30);
  saveUsers(users2); renderHistory();
};
function renderHistory(){
  const u = me(); if(!u) return;
  $("history").innerHTML = (u.history||[]).map((h,i)=>`<div class="card" style="margin-bottom:10px">
    <div class="meta">${esc(h.platform.toUpperCase())} · ${esc(h.style.toUpperCase())} · ${new Date(h.at).toLocaleString("id-ID")}</div>
    <div class="pname">${esc(h.name)}</div>
    <details><summary>Lihat naskah</summary><pre>${esc(h.text)}</pre></details>
    <button class="btn small ghost" data-delhist="${i}">Hapus</button></div>`).join("")
    || '<p class="small">Belum ada naskah. Generate pertamamu di atas.</p>';
}
$("history").onclick = e => {
  const b = e.target.closest("[data-delhist]"); if(!b) return;
  const u = users(); u[session.email].history.splice(Number(b.dataset.delhist),1); saveUsers(u); renderHistory();
};

/* ---------- produk saya ---------- */
$("btnAddManual").onclick = () => {
  const name = $("mName").value.trim(), link = $("mLink").value.trim();
  if(!name || !/^https:\/\//.test(link))
    return $("manualErr").textContent = "Nama produk dan link affiliate https wajib diisi.";
  $("manualErr").textContent = "";
  const u = users();
  u[session.email].manual = [{name, price:Number($("mPrice").value)||0,
    pct:Number($("mPct").value)||0, link}, ...(u[session.email].manual||[])];
  saveUsers(u); renderManual();
};
function renderManual(){
  const u = me(); if(!u) return;
  $("manualList").innerHTML = (u.manual||[]).map((m,i)=>`<div class="card prod">
    <div class="pname">${esc(m.name)}</div>
    <div class="small">Harga ${rp(m.price)} · komisi ${m.pct}% · estimasi <b>${rp(m.price*m.pct/100)}/penjualan</b></div>
    <div class="pbtns" style="flex-wrap:wrap">
      <a class="btn small ghost" href="${esc(m.link)}" target="_blank" rel="noopener">Buka link saya</a>
      <button class="btn small" data-mscript="${i}">Buat naskah</button>
      <button class="btn small ghost" data-mdel="${i}">Hapus</button>
    </div></div>`).join("") || '<p class="small">Belum ada produk tersimpan.</p>';
}
$("manualList").onclick = e => {
  const u = users();
  const del = e.target.closest("[data-mdel]"), scr = e.target.closest("[data-mscript]");
  if(del){ u[session.email].manual.splice(Number(del.dataset.mdel),1); saveUsers(u); renderManual(); }
  if(scr){ const m = u[session.email].manual[Number(scr.dataset.mscript)];
    $("gName").value = m.name; $("gPrice").value = m.price; switchTab("generator"); }
};

/* ---------- kalkulator ---------- */
function calc(){
  const price=Number($("cPrice").value)||0, pct=Number($("cPct").value)||0,
        click=Number($("cClick").value)||0, conv=Number($("cConv").value)||0;
  const per = price*pct/100, sales = click*conv/100;
  $("calcOut").innerHTML = `Komisi/penjualan ${rp(per)} · penjualan/hari ${sales.toFixed(1)}<br>`+
    `Estimasi/hari ${rp(per*sales)} · estimasi/30 hari ${rp(per*sales*30)}`;
}
["cPrice","cPct","cClick","cConv"].forEach(id => $(id).oninput = calc);

/* ticker + reveal */
$("ticker").innerHTML = ["🔥 Produk viral mingguan","💸 Breakdown komisi","✍️ Naskah unik tiap generate",
  "🚫 Bukan bank konten","🔗 Link affiliate sendiri","🎯 Taktik per platform"]
  .map(t=>`<span class="chip">${t}</span>`).join("");
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {rootMargin:"0px 0px 12% 0px"});
document.querySelectorAll(".rv").forEach(el => io.observe(el));
setTimeout(() => document.querySelectorAll(".rv").forEach(el => el.classList.add("in")), 3000);
render();
