"use strict";
const GATE_LINK = "https://s.shopee.co.id/3LTbTkTSZ0";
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
 {name:"YOU AcnePlus Spot Care",cat:"Skincare",platform:"Shopee",price:45396,sold:623000,rating:4.9,pct:null,src:"CekDeal, katalog Shopee 22 Des 2026"},
 {name:"ELFORMULA Bundle 2in1 Peeling + CeraHydro Barrier",cat:"Skincare",platform:"Shopee",price:189000,sold:95600,rating:4.91,pct:null,src:"LarisID, snapshot 7 Des 2026"},
 // Bayi
 {name:"Sweety Silver Pants Cloud Soft Popok Bayi",cat:"Bayi",platform:"Shopee",price:29999,sold:402934,rating:4.88,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Baby Happy Body Fit Pants Paket 2 Ball Popok Bayi",cat:"Bayi",platform:"Shopee",price:77999,sold:339999,rating:4.9,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Sweety Silver Soft Cloud Pants Perekat Popok Bayi",cat:"Bayi",platform:"Shopee",price:46000,sold:197264,rating:4.89,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"MamyPoko Pants Tidak Gembung Popok Bayi",cat:"Bayi",platform:"Shopee",price:43300,sold:57860,rating:4.85,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"MamyPoko X-tra Kering NB-S44 Popok Newborn",cat:"Bayi",platform:"Shopee",price:49941,sold:133981,rating:4.91,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Makuku Popok Bayi",cat:"Bayi",platform:"Shopee",price:50600,sold:50000,rating:4.9,pct:null,src:"LarisID, snapshot Des 2026"},
 // Fashion / jilbab
 {name:"Alsha Bergo Kalea Jilbab Instan",cat:"Fashion",platform:"TikTok Shop",price:16010,sold:212000,rating:4.9,pct:10,src:"TokConnect, periode 17-23 Des 2026"},
 {name:"Bergo Instan Naykila Two Tone Jilbab Rayon Viscose",cat:"Fashion",platform:"Shopee",price:26900,sold:10000,rating:4.9,pct:null,src:"Katalog Shopee 12 Des 2026"},
 {name:"Segi Empat Paris Premium Anti Letoy Jilbab Hijab",cat:"Fashion",platform:"Shopee",price:21991,sold:202323,rating:4.83,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Elzatta Hijab Segiempat Scarf Polycotton Obelia",cat:"Fashion",platform:"Shopee",price:30000,sold:189862,rating:4.86,pct:null,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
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
 {name:"HAN RIVER Rice Cooker",cat:"Dapur",platform:"Shopee",price:219000,sold:10000,rating:4.8,pct:null,elek:true,src:"LarisID, snapshot Des 2026"},
 // Gadget / Elektronik
 {name:"Anker Soundcore R50i NC Earbuds ANC",cat:"Gadget",platform:"Shopee",price:297000,sold:80557,rating:4.93,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Baseus BP1 Pro TWS Adaptive ANC",cat:"Gadget",platform:"Shopee",price:379000,sold:24707,rating:4.94,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"ACOME TWS ENC ANC Bluetooth Earphone",cat:"Gadget",platform:"Shopee",price:159900,sold:24281,rating:4.83,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"HUAWEI FreeBuds SE 4 ANC TWS",cat:"Gadget",platform:"Shopee",price:438000,sold:16690,rating:4.95,pct:null,elek:true,src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Redmi Buds 6 Play TWS",cat:"Gadget",platform:"Shopee",price:149000,sold:10000,rating:4.8,pct:null,elek:true,src:"Katalog Shopee Des 2026"},
 // Otomotif
 {name:"Cover Motor DRACCO Anti Air",cat:"Otomotif",platform:"Shopee",price:97500,sold:10000,rating:4.8,pct:null,src:"LarisID, snapshot Des 2026"},
 {name:"Lampu RTD M11Z Motor LED",cat:"Otomotif",platform:"Shopee",price:128000,sold:10000,rating:4.8,pct:null,src:"LarisID, snapshot Des 2026"},
 {name:"Holder HP Motor Tangkai Panjang Besi",cat:"Otomotif",platform:"Shopee",price:50000,sold:5000,rating:4.8,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Kaliper Cakram Belakang KLX150 Nissin Set Breket",cat:"Otomotif",platform:"Shopee",price:209100,sold:4000,rating:4.9,pct:null,src:"Katalog Shopee Des 2026"},
 {name:"Helm Half Face SNI",cat:"Otomotif",platform:"Shopee",price:250000,sold:10000,rating:4.8,pct:null,src:"Kisaran listing Shopee 14 Des 2026"},
 // Pancing (hobi, masuk Gadget? kategori sendiri via kata kunci)
 {name:"Joran Spinning Paradise II Power Nano Fiber Pancing",cat:"Otomotif",platform:"Shopee",price:198850,sold:13968,rating:4.8,pct:null,kw:"pancing joran reel senar kail umpan",src:"LarisID, snapshot 7 Des 2026 (ulasan)"},
 {name:"Joran Tegek Shimano Borderless GLA Full Carbon Pancing",cat:"Otomotif",platform:"Shopee",price:243354,sold:356,rating:4.8,pct:null,kw:"pancing joran tegek reel senar kail",src:"Katalog Shopee Des 2026"},
{name:"Alpha Arbutin Soap 10% Niacinamide Aftermyskin",cat:"Skincare",platform:"TikTok Shop",price:208224,sold:40000,rating:4.9,pct:10,kw:"sabun skincare wajah glowing cerah niacinamide bodycare perawatan kulit wanita pria",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Velixir Parfums Icarus for Unisex Extrait de Parfum 100",cat:"Skincare",platform:"TikTok Shop",price:482797,sold:21624,rating:5.0,pct:5,kw:"parfum wangi unisex pria wanita fragrance tahan lama skincare bodycare",src:"TokConnect 30 hari s.d. 29 Des 2026 (estimasi unit), rating TikTok Shop ID"},
{name:"PRETTYME BUNDLING!! Foundy Balm & Velvet Blush Perfect",cat:"Skincare",platform:"TikTok Shop",price:92820,sold:60000,rating:4.8,pct:6,kw:"makeup blush foundation balm wajah skincare kosmetik wanita cantik",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Madame Gie Necessity Sheet Mask - Masker Perawatan Wajah",cat:"Skincare",platform:"TikTok Shop",price:24971,sold:23000,rating:4.8,pct:5,kw:"masker wajah sheet mask skincare glowing lembab perawatan kulit wanita",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"FOCALLURE Eyebrow Gel Waterproof Cream 5 Colors",cat:"Skincare",platform:"TikTok Shop",price:38100,sold:5600,rating:4.9,pct:6,kw:"alis eyebrow gel makeup waterproof kosmetik wanita skincare wajah",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Deoxide Antiperspirant Deodorant Roll On BRIGHT",cat:"Skincare",platform:"TikTok Shop",price:43981,sold:4300,rating:4.9,pct:4,kw:"deodorant ketiak antiperspirant bau badan cerah skincare bodycare pria wanita",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"YOU Radiance 5% Niacinamide-B5 Tone Up Lazy Cream 30G",cat:"Skincare",platform:"TikTok Shop",price:80220,sold:2300,rating:4.9,pct:5,kw:"cream wajah tone up niacinamide skincare glowing cerah wanita makeup",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"SKINVU WHITENING Glowing Set Bodycare",cat:"Skincare",platform:"TikTok Shop",price:126080,sold:6800,rating:4.9,pct:8,kw:"body lotion scrub whitening glowing skincare badan cerah wanita perawatan kulit",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Deoxide Antiperspirant Deodorant Roll On POWER",cat:"Skincare",platform:"TikTok Shop",price:43980,sold:3000,rating:4.9,pct:4,kw:"deodorant ketiak antiperspirant bau badan keringat skincare bodycare pria wanita",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"MOSSÈRU Shower Gel for Acne Care with Propolis",cat:"Skincare",platform:"TikTok Shop",price:99522,sold:3800,rating:4.9,pct:1,kw:"sabun mandi shower gel jerawat badan skincare bodycare propolis wanita pria",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"MOSSÈRU Shower Gel for Brightening with Tranexamic",cat:"Skincare",platform:"TikTok Shop",price:99423,sold:9500,rating:4.9,pct:1,kw:"sabun mandi shower gel brightening cerah badan skincare bodycare wanita pria",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"MOSSÈRU Hair Fall Treatment Shampoo and Revitalizing",cat:"Skincare",platform:"TikTok Shop",price:119368,sold:73000,rating:4.9,pct:1,kw:"shampo rambut rontok haircare perawatan rambut wanita pria skincare",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"FOCALLURE 2PCS Set Primer dan Setting Spray Makeup Set",cat:"Skincare",platform:"TikTok Shop",price:117619,sold:3400,rating:4.9,pct:5,kw:"primer setting spray makeup kosmetik wajah wanita skincare tahan lama",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Barber Daily Set Rambut Sehat + Bebas Ketombe",cat:"Skincare",platform:"TikTok Shop",price:93225,sold:2200,rating:4.9,pct:5,kw:"shampo hair tonic rambut ketombe rontok pria perawatan rambut barber",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Braven Eau De Parfum 100ML - GET 5 - Cool WTR - Barber",cat:"Skincare",platform:"TikTok Shop",price:118713,sold:1600,rating:5.0,pct:4,kw:"parfum pria wangi barber fragrance tahan lama bodycare skincare",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Alphawhite Tone Up Body Spray with 5% Niacinamide",cat:"Skincare",platform:"TikTok Shop",price:28980,sold:5100,rating:5.0,pct:5,kw:"body spray tone up niacinamide cerah badan skincare wanita glowing",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Joybasic - All Day Fit Crew Neck Fitted T-shirt",cat:"Fashion",platform:"TikTok Shop",price:196034,sold:1700,rating:4.9,pct:6,kw:"baju kaos tshirt wanita atasan fitted fashion pakaian cewek",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Joybasic - All Day Fit Crew Neck Fitted Long Sleeve",cat:"Fashion",platform:"TikTok Shop",price:119622,sold:1100,rating:4.9,pct:6,kw:"baju kaos lengan panjang wanita atasan fashion pakaian cewek",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"No Void Minds FORMLOCK Regular T-Shirt | Core",cat:"Fashion",platform:"TikTok Shop",price:75290,sold:1300,rating:4.8,pct:8,kw:"baju kaos tshirt pria wanita atasan fashion pakaian distro",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"JAIN - Hijab Instan Talita Two Tone Tali Bandana Rayon",cat:"Fashion",platform:"TikTok Shop",price:27745,sold:22000,rating:4.8,pct:10,kw:"hijab bergo instan wanita muslim kerudung baju fashion cewek",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"KALISHA X MIMA - Vanya Paket Bundling 3 PCS Size S Bergo",cat:"Fashion",platform:"TikTok Shop",price:106954,sold:2900,rating:4.9,pct:5,kw:"hijab bergo instan wanita muslim kerudung paket baju fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Selora Instan Hijab bergo tali Two Tone Size S/M Jersey",cat:"Fashion",platform:"TikTok Shop",price:27141,sold:13000,rating:4.8,pct:10,kw:"hijab bergo instan tali wanita muslim kerudung jersey baju fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Nonni Sakura Set Celana Motif Bordir Rayon Twill Polos",cat:"Fashion",platform:"TikTok Shop",price:141673,sold:2900,rating:4.8,pct:5,kw:"setelan wanita celana baju atasan rayon bordir fashion muslim cewek",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Infinix Smart 20 4/64GB - Up to 8GB Extended RAM",cat:"Gadget",platform:"TikTok Shop",price:2107280,sold:522,rating:4.9,pct:2,kw:"hp handphone smartphone android gadget elektronik infinix",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Infinix Smart 20E 6/128GB - Up to 12GB RAM - T7250",cat:"Gadget",platform:"TikTok Shop",price:2709859,sold:3500,rating:5.0,pct:2,kw:"hp handphone smartphone android gadget elektronik infinix ram besar",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Infinix Smart 20E 8/128GB - Up to 12GB RAM - T7250",cat:"Gadget",platform:"TikTok Shop",price:2993890,sold:491,rating:5.0,pct:2,kw:"hp handphone smartphone android gadget elektronik infinix ram besar",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Eggel Terra 3S 360 Waterproof Bluetooth Speaker with RGB",cat:"Gadget",platform:"TikTok Shop",price:542024,sold:84,rating:4.9,pct:3,kw:"speaker bluetooth portable gadget elektronik musik waterproof rgb",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"RAPAtech Charger ION PRO GaN60W AVS PD 3.2 Fast Charger",cat:"Gadget",platform:"TikTok Shop",price:248246,sold:1500,rating:5.0,pct:10,kw:"charger hp fast charging adaptor kabel gadget elektronik iphone android",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"COD HALAL I (ISI 10 PCS) MOMOTARO KUKIS SHORTBREAD 40gr",cat:"Makanan",platform:"TikTok Shop",price:25132,sold:1400,rating:4.8,pct:8,kw:"kukis cookies snack cemilan makanan ringan halal kue",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"PROMO GUNCANG - Indocafe Coffeemix 3 in 1 100 sachet",cat:"Makanan",platform:"TikTok Shop",price:204169,sold:3900,rating:4.9,pct:1,kw:"kopi sachet coffeemix minuman makanan snack kopi susu",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Paket Favorit Mas Yangun - Eatsambel",cat:"Makanan",platform:"TikTok Shop",price:98957,sold:2200,rating:4.8,pct:9,kw:"sambal makanan pedas lauk snack kuliner paket sambel",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Paket Kerjasama Mas Yangun - Eatsambel",cat:"Makanan",platform:"TikTok Shop",price:136717,sold:2100,rating:4.9,pct:9,kw:"sambal makanan pedas lauk kuliner paket sambel snack",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"HiLo Renceng 10 Sachet - Minuman Tinggi Kalsium Bervitamin",cat:"Makanan",platform:"TikTok Shop",price:20206,sold:5400,rating:4.9,pct:3,kw:"susu kalsium minuman sachet makanan kesehatan tulang vitamin",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Sido Muncul Minuman Kunyit Asam 5's",cat:"Makanan",platform:"TikTok Shop",price:9049,sold:4300,rating:5.0,pct:7,kw:"kunyit asam minuman herbal jamu makanan kesehatan wanita",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Natur-E Paket Soft Capsule - White 16s & Advanced 16s",cat:"Kesehatan",platform:"TikTok Shop",price:120042,sold:2600,rating:4.9,pct:3,kw:"vitamin e suplemen kesehatan kulit skincare wanita kapsul",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Natur-E Paket Soft Capsule - White 32s & Advanced 32s",cat:"Kesehatan",platform:"TikTok Shop",price:179219,sold:1100,rating:4.9,pct:3,kw:"vitamin e suplemen kesehatan kulit skincare wanita kapsul paket",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"PAKET HEMAT A Kalon SBOOST Bundle A Premium Isi 30 Kapsul",cat:"Kesehatan",platform:"TikTok Shop",price:107757,sold:2900,rating:4.8,pct:20,kw:"suplemen kapsul kesehatan pria stamina vitamin herbal",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Natur-E Advanced Soft Capsule 32s",cat:"Kesehatan",platform:"TikTok Shop",price:104070,sold:1400,rating:4.9,pct:4,kw:"vitamin e suplemen kesehatan kulit wanita kapsul astaxanthin",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Natur-E Soft Capsule Skin Start 100 IU 16s",cat:"Kesehatan",platform:"TikTok Shop",price:27966,sold:3700,rating:4.9,pct:3,kw:"vitamin e suplemen kesehatan kulit remaja wanita kapsul",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Zymuno For Femme - Original 200ml/Botol",cat:"Kesehatan",platform:"TikTok Shop",price:150789,sold:1100,rating:4.8,pct:10,kw:"madu herbal wanita kesehatan suplemen minuman botol",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Natur-E Paket Soft Capsule - White 32s & Advanced 16s",cat:"Kesehatan",platform:"TikTok Shop",price:173557,sold:149,rating:4.8,pct:3,kw:"vitamin e suplemen kesehatan kulit skincare wanita kapsul paket",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"HIGH SELECT Set Peralatan Dapur Silikon Spatula Teflon",cat:"Dapur",platform:"TikTok Shop",price:29959,sold:2000,rating:4.9,pct:10,kw:"peralatan dapur spatula silikon masak kitchenware rumah tangga sutil",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"DOPS For Car – Parfum Mobil Gantung Mewah",cat:"Otomotif",platform:"TikTok Shop",price:39205,sold:3300,rating:4.9,pct:10,kw:"parfum mobil gantung wangi otomotif aksesoris mobil pengharum",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Bracket Plat Nomor Yamaha Nmax turbo Nmax NEO S",cat:"Otomotif",platform:"TikTok Shop",price:85433,sold:300,rating:4.8,pct:10,kw:"bracket plat nomor motor nmax yamaha otomotif aksesoris motor",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"GEAR SET Gir set paket rantai roda Supra fit new Supra",cat:"Otomotif",platform:"TikTok Shop",price:115615,sold:358,rating:4.9,pct:5,kw:"gear gir rantai motor supra honda otomotif sparepart motor",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Wardah Sunscreen UV Shield All Series",cat:"Skincare",platform:"Shopee",price:39303,sold:213874,rating:4.93,pct:null,kw:"sunscreen tabir surya pelindung matahari wajah spf skincare perawatan kulit official wardah",src:"LarisID snapshot 7 Des 2026 (ulasan), Wardah Official Shop"},
{name:"UNITARY Global GlowingSuncare Sunscreen UV Protector",cat:"Skincare",platform:"Shopee",price:45000,sold:419000,rating:4.9,pct:null,kw:"sunscreen tabir surya glowing cerah wajah pelindung uv skincare official unitary",src:"CekDeal, katalog Shopee dicek 30 Des 2026, UNITARY Official Store"},
{name:"SKINTIFIC All Day Light Sunscreen Mist SPF 50 PA++++ 120ml",cat:"Skincare",platform:"Shopee",price:92990,sold:110702,rating:4.91,pct:null,kw:"sunscreen mist semprot tabir surya spf50 wajah ringan skincare official skintific",src:"LarisID snapshot 7 Des 2026 (ulasan), SKINTIFIC Official Store"},
{name:"Kahf Sunscreen All Series Bright Fresh & Acne",cat:"Skincare",platform:"Shopee",price:42750,sold:106317,rating:4.88,pct:null,kw:"sunscreen pria tabir surya wajah jerawat cerah segar skincare kahf official",src:"LarisID snapshot 7 Des 2026 (ulasan), Kahf Official Shop"},
{name:"SKINTIFIC 5X Ceramide Barrier Moisturizer Wajah/Badan Krim",cat:"Skincare",platform:"Shopee",price:269000,sold:386274,rating:4.93,pct:null,kw:"moisturizer pelembab wajah ceramide skin barrier kulit kering sensitif krim skincare official skintific",src:"LarisID snapshot 7 Des 2026 (ulasan), SKINTIFIC Official Store"},
{name:"[3PCS FREE CUSHION] Glowsophy Watermelon Brightening Moisturizer Gel",cat:"Skincare",platform:"Shopee",price:38000,sold:284857,rating:4.88,pct:null,kw:"moisturizer gel pelembab wajah semangka brightening cerah glowing skincare paket official glowsophy",src:"LarisID snapshot 7 Des 2026 (ulasan), Glowsophy Official Store"},
{name:"La Roche Posay Cicaplast Baume B5+ Soothing Balm 40ml",cat:"Skincare",platform:"Shopee",price:246100,sold:168447,rating:4.94,pct:null,kw:"balm krim penenang kulit kering sensitif iritasi pelembab wajah skincare official la roche posay",src:"LarisID snapshot 7 Des 2026 (ulasan), La Roche Posay Official Shop"},
{name:"Wardah Lightening 10% Niacinamide Symradiance Serum Ampoule",cat:"Skincare",platform:"Shopee",price:89000,sold:158863,rating:4.89,pct:null,kw:"serum wajah niacinamide mencerahkan flek hitam bekas jerawat glowing skincare official wardah",src:"LarisID snapshot 7 Des 2026 (ulasan), Wardah Official Shop"},
{name:"Elsheskin Radiant Advance Serum 20ml Brightening Serum",cat:"Skincare",platform:"Shopee",price:134000,sold:59282,rating:4.91,pct:null,kw:"serum brightening mencerahkan wajah kusam flek glowing skincare official elsheskin",src:"LarisID snapshot 7 Des 2026 (ulasan), ElsheSkin Official Shop"},
{name:"SOMETHINC Low pH Gentle Jelly Cleanser Sabun Cuci Muka",cat:"Skincare",platform:"Shopee",price:41900,sold:183437,rating:4.93,pct:null,kw:"facial wash cleanser sabun cuci muka lembut low ph kulit sensitif jerawat skincare official somethinc",src:"LarisID snapshot 7 Des 2026 (ulasan), SOMETHINC Official Shop"},
{name:"ACNAWAY Mugwort Gel Facial Wash 100ml Acne Friendly Gentle Cleanser",cat:"Skincare",platform:"Shopee",price:35900,sold:147214,rating:4.88,pct:null,kw:"facial wash sabun cuci muka jerawat mugwort gel lembut kulit berminyak skincare official acnaway",src:"LarisID snapshot 7 Des 2026 (ulasan), Acnaway Official Shop"},
{name:"Kahf Face Wash Oil and Acne Care 100 ml Sabun Cuci Muka Pria",cat:"Skincare",platform:"Shopee",price:41650,sold:124983,rating:4.88,pct:null,kw:"face wash sabun cuci muka pria berminyak jerawat pembersih wajah skincare kahf official",src:"LarisID snapshot 7 Des 2026 (ulasan), Kahf Official Shop"},
{name:"MOSSDOOM Sling Bag Valerie Tas Wanita",cat:"Fashion",platform:"Shopee",price:166900,sold:135905,rating:4.88,pct:null,kw:"tas selempang wanita sling bag bahu perempuan fashion kekinian official mossdoom",src:"LarisID snapshot 7 Des 2026 (ulasan), Mossdoom Official Shop"},
{name:"TasMolly READY TAS BAHU MINI SLING BAG SELEMPANG WAIST BAG SHOULDER",cat:"Fashion",platform:"Shopee",price:61740,sold:32834,rating:4.84,pct:null,kw:"tas bahu mini selempang wanita waist bag shoulder bag perempuan fashion",src:"LarisID snapshot 7 Des 2026 (ulasan), TasMolly"},
{name:"CORALDAISY Tas Wanita 2026 Terbaru Handbag Sling Bag Fashion",cat:"Fashion",platform:"Shopee",price:126399,sold:30444,rating:4.86,pct:null,kw:"tas wanita handbag selempang bahu perempuan terbaru fashion kekinian",src:"LarisID snapshot 7 Des 2026 (ulasan), js5revmmjy"},
{name:"MOSSDOOM Tas Wanita Jenye Bag Tas Selempang Wanita",cat:"Fashion",platform:"Shopee",price:199000,sold:26223,rating:4.87,pct:null,kw:"tas selempang wanita bahu perempuan fashion elegan official mossdoom jenye",src:"LarisID snapshot 7 Des 2026 (ulasan), Mossdoom Official Shop"},
{name:"Hathin muii Genie Wallet Dompet Wanita Original Realpic Croco",cat:"Fashion",platform:"Shopee",price:50000,sold:59581,rating:4.83,pct:null,kw:"dompet wanita croco lipat perempuan wallet fashion kado",src:"LarisID snapshot 7 Des 2026 (ulasan), Hathin muii"},
{name:"SELUSA VIONNY WALLET (Free Box Exclusive) Dompet Lipat Leather",cat:"Fashion",platform:"Shopee",price:55400,sold:49250,rating:4.92,pct:null,kw:"dompet lipat wanita kulit leather wallet perempuan free box kado fashion selusa",src:"LarisID snapshot 7 Des 2026 (ulasan), Selusa"},
{name:"SELUSA JEMA WALLET LEATHER (Free Hardbox Exclusive) Dompet Lipat",cat:"Fashion",platform:"Shopee",price:64900,sold:32947,rating:4.91,pct:null,kw:"dompet lipat wanita leather kulit wallet perempuan hardbox kado fashion selusa",src:"LarisID snapshot 7 Des 2026 (ulasan), Selusa"},
{name:"PVN Taeri Sepatu Sneakers Olahraga Wanita Sport Shoes Pink Blue Grey",cat:"Fashion",platform:"Shopee",price:125066,sold:77527,rating:4.86,pct:null,kw:"sepatu sneakers wanita olahraga sport shoes perempuan lari jogging fashion official pvn",src:"LarisID snapshot 7 Des 2026 (ulasan), PVN Official Shop"},
{name:"Zeodda Yoona Sepatu Sneaker Wanita Korea Sporty Traning Jogging",cat:"Fashion",platform:"Shopee",price:98900,sold:70203,rating:4.87,pct:null,kw:"sepatu sneaker wanita korea sporty jogging lari perempuan fashion official zeodda",src:"LarisID snapshot 7 Des 2026 (ulasan), Zeodda Official Shop"},
{name:"PVN Soodam Sepatu Sneakers Kets Putih Hitam Wanita Sport Shoes Kasual",cat:"Fashion",platform:"Shopee",price:149999,sold:46297,rating:4.85,pct:null,kw:"sepatu sneakers kets putih hitam wanita kasual sport perempuan fashion official pvn",src:"LarisID snapshot 7 Des 2026 (ulasan), PVN Official Shop"},
{name:"SOVELLA Alexa Sepatu Sekolah Hitam Polos Wanita Kasual",cat:"Fashion",platform:"Shopee",price:169900,sold:39288,rating:4.84,pct:null,kw:"sepatu sekolah hitam wanita kasual perempuan sneakers fashion official sovella",src:"LarisID snapshot 7 Des 2026 (ulasan), Sovella Official Shop"},
{name:"Aerostreet Austin Sneakers Casual 37-44 Coklat Tua Natural",cat:"Fashion",platform:"Shopee",price:209900,sold:30520,rating:4.90,pct:null,kw:"sepatu sneakers kasual pria wanita coklat casual fashion official aerostreet",src:"LarisID snapshot 7 Des 2026 (ulasan), AEROSTREET Official Shop"},
{name:"No Void Minds FORMLOCK Oversized T-Shirt | Core",cat:"Fashion",platform:"Shopee",price:99900,sold:84261,rating:4.89,pct:null,kw:"kaos oversize pria tshirt baju distro unisex longgar fashion official no void minds",src:"LarisID snapshot 7 Des 2026 (ulasan), NO VOID MINDS Official Shop"},
{name:"WUSH CLUB BOXY FIT TEE BAJU KAOS DISTRO PRIA WANITA POLOS OVERSIZE",cat:"Fashion",platform:"Shopee",price:47700,sold:60772,rating:4.82,pct:null,kw:"kaos boxy fit oversize polos pria wanita baju distro unisex fashion wush club",src:"LarisID snapshot 7 Des 2026 (ulasan), Wush Club"},
{name:"ZAYIDA Kiya Cargo Pants Wanita Highwaist Loose Korean Style Jumbo",cat:"Fashion",platform:"Shopee",price:83179,sold:67940,rating:4.80,pct:null,kw:"celana cargo wanita highwaist loose korean style jumbo kargo perempuan fashion zayida",src:"LarisID snapshot 7 Des 2026 (ulasan), Zayida Girls"},
{name:"STACIE POCKET PANTS M-XXXXL CELANA CARGO PRIA WANITA UNISEX",cat:"Fashion",platform:"Shopee",price:65500,sold:34454,rating:4.81,pct:null,kw:"celana cargo pria wanita unisex jumbo pocket pants kargo big size fashion",src:"LarisID snapshot 7 Des 2026 (ulasan), BEALLY COLLECTION"},
{name:"Dimsum Ayam Premium Frozen isi 50 pcs",cat:"Makanan",platform:"Shopee",price:131000,sold:25805,rating:4.97,pct:null,kw:"dimsum ayam frozen premium isi 50 siomay camilan snack viral makanan beku",src:"LarisID snapshot 7 Des 2026 (ulasan), indodimsum"},
{name:"Dimsum Isi 50 pcs Halal dengan Saus di Kota Bandung Indonesia PREMIUM",cat:"Makanan",platform:"Shopee",price:145000,sold:24198,rating:4.94,pct:null,kw:"dimsum halal isi 50 saus premium siomay camilan snack viral makanan frozen bandung",src:"LarisID snapshot 7 Des 2026 (ulasan), huisaengdimsum"},
{name:"Dimsum Premium Dimsum Mini isi 100 pcs dengan Saus di Kota Bandung",cat:"Makanan",platform:"Shopee",price:147500,sold:19111,rating:4.93,pct:null,kw:"dimsum mini premium isi 100 saus siomay camilan snack viral makanan frozen",src:"LarisID snapshot 7 Des 2026 (ulasan), huisaengdimsum"},
{name:"Dimsum Halal Ayam Mix Topping Isi 50 Pcs",cat:"Makanan",platform:"Shopee",price:113500,sold:15904,rating:4.95,pct:null,kw:"dimsum ayam halal mix topping isi 50 siomay camilan snack viral makanan",src:"LarisID snapshot 7 Des 2026 (ulasan), Dimsum NonaHau"},
{name:"Abon Sapi SUPER 250 gram Kemasan Ziplock",cat:"Makanan",platform:"Shopee",price:64900,sold:5675,rating:4.94,pct:null,kw:"abon sapi super lauk kering kemasan ziplock makanan oleh oleh snack gurih",src:"LarisID snapshot 7 Des 2026 (ulasan), abonsuper.id"},
{name:"Dapoer Kuno Oseng Tuna Asap Pedas 250gr",cat:"Makanan",platform:"Shopee",price:54000,sold:5361,rating:4.86,pct:null,kw:"oseng tuna asap pedas lauk siap saji sambal ikan makanan kemasan official dapoer kuno",src:"LarisID snapshot 7 Des 2026 (ulasan), Dapoer Kuno Official Store"},
{name:"SALE Paket sushi nori 10 lembar + bambu sushi 1 nori rumput laut",cat:"Makanan",platform:"Shopee",price:39999,sold:15783,rating:4.87,pct:null,kw:"nori sushi rumput laut lembaran paket bambu gulung kimbap gimbap snack makanan korea",src:"LarisID snapshot 7 Des 2026 (ulasan), MayaLightElectro"},
{name:"Nori Sushi 20 lembar rumput laut sushi java sakao seaweed",cat:"Makanan",platform:"Shopee",price:45555,sold:15029,rating:4.90,pct:null,kw:"nori sushi 20 lembar rumput laut seaweed kimbap gimbap snack makanan korea",src:"LarisID snapshot 7 Des 2026 (ulasan), MayaLightShop"},
{name:"SilverQueen 55gr / 52gr 1 Box Isi 10 Coklat Semua Rasa Mede Almond",cat:"Makanan",platform:"Shopee",price:137900,sold:23295,rating:4.89,pct:null,kw:"coklat silverqueen box isi 10 mede almond cokelat snack manis kado makanan",src:"LarisID snapshot 7 Des 2026 (ulasan), COKLAT 88 BANDUNG"},
{name:"Emomcare Tas Bayi Multifungsi Tas popok Baby diapers bag",cat:"Bayi",platform:"Shopee",price:98898,sold:26001,rating:4.89,pct:null,kw:"tas bayi multifungsi diaper bag popok perlengkapan newborn ibu bayi emomcare",src:"LarisID snapshot 7 Des 2026 (ulasan), Emomcare"},
{name:"FitPac Diaper Bag Tas Bayi Caddy Bag Size Medium DiaperPac Medium",cat:"Bayi",platform:"Shopee",price:178181,sold:12212,rating:4.87,pct:null,kw:"diaper bag tas bayi caddy organizer perlengkapan popok newborn official fitpac",src:"LarisID snapshot 7 Des 2026 (ulasan), FitPac Bebe Official Shop"},
{name:"Huggy Baby BAG01 Rope Caddy Bag Diaper Bag Organizer Bag Tas Bayi",cat:"Bayi",platform:"Shopee",price:150000,sold:10941,rating:4.93,pct:null,kw:"caddy bag tas bayi organizer diaper perlengkapan newborn ibu bayi huggy",src:"LarisID snapshot 7 Des 2026 (ulasan), Huggy Baby"},
{name:"Omiland Tas Perlengkapan Bayi Diaper Bag Ukuran Besar Big Alpaca",cat:"Bayi",platform:"Shopee",price:161000,sold:10793,rating:4.92,pct:null,kw:"tas perlengkapan bayi diaper bag besar alpaca popok newborn official omiland",src:"LarisID snapshot 7 Des 2026 (ulasan), Omiland Official Shop"},
{name:"COCONI Wide-Neck Feeding Baby Bottle 150ml/270ml Botol Susu Bayi",cat:"Bayi",platform:"Shopee",price:42900,sold:39506,rating:4.88,pct:null,kw:"botol susu bayi wide neck dot feeding newborn anti kolik perlengkapan bayi official coconi",src:"LarisID snapshot 7 Des 2026 (ulasan), Coconi Baby Official Shop"},
{name:"BANYAK MOTIF Promo 3Pcs LIBBY Miyo Aruchi Setelan Atasan Pendek",cat:"Bayi",platform:"Shopee",price:55000,sold:56336,rating:4.90,pct:null,kw:"setelan bayi 3 pcs baju atasan celana pendek newborn libby pakaian bayi",src:"LarisID snapshot 7 Des 2026 (ulasan), CherryBabyKidsShop Official"},
{name:"3 Pcs Setelan Bayi WinteKu Baju Pendek Celana Pendek Baju Panjang",cat:"Bayi",platform:"Shopee",price:77705,sold:43363,rating:4.84,pct:null,kw:"setelan bayi 3 pcs baju celana pendek panjang newborn pakaian bayi winteku",src:"LarisID snapshot 7 Des 2026 (ulasan), Arevy Babyshop"},
{name:"Cream Wajah Bayi Mama's Choice Baby Daily Nourishing Face Cream",cat:"Bayi",platform:"Shopee",price:86327,sold:73456,rating:4.92,pct:null,kw:"krim wajah bayi face cream pelembab kulit bayi newborn perawatan bayi official mamas choice",src:"LarisID snapshot 7 Des 2026 (ulasan), Mama's Choice Official Shop"},
{name:"POCO C71 (4+4GB/128GB) Performa Cadas Layar 6.88 inch 120Hz",cat:"Gadget",platform:"Shopee",price:1949000,sold:46114,rating:4.95,pct:null,elek:true,kw:"hp poco murah handphone smartphone gaming layar 120hz ram besar baterai awet ponsel android official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), POCO Official Store"},
{name:"POCO C85 (6/128 GB) (8/256 GB) Baterai Besar 6000mAh",cat:"Gadget",platform:"Shopee",price:2249000,sold:15591,rating:4.94,pct:null,elek:true,kw:"hp poco baterai besar 6000mah handphone smartphone murah ponsel android ram 8gb memori 256gb official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), POCO Official Store"},
{name:"Samsung Galaxy A07 4/64GB - Black",cat:"Gadget",platform:"Shopee",price:2159000,sold:15528,rating:4.94,pct:null,elek:true,kw:"hp samsung galaxy handphone smartphone murah ponsel android kamera bagus baterai awet official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Samsung Official Shop"},
{name:"Infinix Smart 20 4/64GB Up to 8GB Extended RAM Mediatek Helio G81",cat:"Gadget",platform:"Shopee",price:1849000,sold:12477,rating:4.95,pct:null,elek:true,kw:"hp infinix murah handphone smartphone gaming ponsel android ram besar layar luas official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Infinix Official Shop"},
{name:"Tozo AEROSOUND3 Smart Hybrid ANC AI ENC TWS",cat:"Gadget",platform:"Shopee",price:349000,sold:20738,rating:4.93,pct:null,elek:true,kw:"tws earphone bluetooth headset nirkabel anc noise cancelling peredam bising earbuds musik telepon official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), TOZO Official Store"},
{name:"UGREEN Power Bank 10000mAh 20000mAh PD Type C Fast Charging 20w 30w",cat:"Gadget",platform:"Shopee",price:206000,sold:21035,rating:4.94,pct:null,elek:true,kw:"powerbank power bank 20000mah fast charging cas cepat type c baterai cadangan hp travel official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), UGREEN Official Store"},
{name:"ACMIC DIGIMAX 20000mAh Powerbank Mini 22.5W Fast Charging Type C Black",cat:"Gadget",platform:"Shopee",price:415000,sold:10441,rating:4.91,pct:null,elek:true,kw:"powerbank mini 20000mah fast charging cas cepat baterai cadangan hp type c travel official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), ACMIC Official Shop"},
{name:"Apple 20W USB-C Power Adapter",cat:"Gadget",platform:"Shopee",price:399000,sold:79380,rating:4.95,pct:null,elek:true,kw:"charger iphone adaptor cas kepala charger usb c 20w fast charging pengisi daya hp apple official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), iBox Official Shop"},
{name:"CHARGER 20W FAST CHARGING USB C 1 Paket Charger",cat:"Gadget",platform:"Shopee",price:110250,sold:34470,rating:4.84,pct:null,elek:true,kw:"charger iphone 20w fast charging cas cepat adaptor kabel usb c pengisi daya hp garansi official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), iCast Official Store"},
{name:"SEKAI Pemanggang Roti Toaster Sandwich Waffle Roti Panggang TS 89",cat:"Dapur",platform:"Shopee",price:199500,sold:10904,rating:4.83,pct:null,elek:true,kw:"toaster pemanggang roti sandwich maker waffle alat panggang roti sarapan dapur elektrik official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Sekai Official Shop"},
{name:"Simplus Sandwich Maker Pemanggang Roti Toaster Anti Lengket Low Watt",cat:"Dapur",platform:"Shopee",price:198050,sold:8421,rating:4.89,pct:null,elek:true,kw:"sandwich maker pemanggang roti toaster anti lengket low watt hemat listrik sarapan dapur official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Simplus Official Shop"},
{name:"ecentio lunch box stainless 304 1000ml kotak makan anti tumpah Versi 2.0",cat:"Dapur",platform:"Shopee",price:150000,sold:33652,rating:4.92,pct:null,kw:"kotak makan lunch box stainless bekal makan anti tumpah tempat bekal anak kantor sekolah official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), ecentio Official Shop"},
{name:"YESALL Lunch Box 1100ml Anti Tumpah Kotak Makan 3 Sekat dengan Sendok",cat:"Dapur",platform:"Shopee",price:39900,sold:9530,rating:4.91,pct:null,kw:"kotak makan lunch box 3 sekat anti tumpah bekal makan anak sekolah kantor tempat bekal official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), YES ALL Official Store"},
{name:"CIVAGO 13oz 385ml Mug Kopi Stainless Steel Lapisan Keramik",cat:"Dapur",platform:"Shopee",price:120148,sold:63672,rating:4.93,pct:null,kw:"mug kopi tumbler stainless cangkir kopi gelas termos tahan panas dingin botol minum kopi",src:"LarisID snapshot 7 Des 2026 (ulasan), CIVAGO"},
{name:"WINN Regulator Gas W900M Triple Lock",cat:"Dapur",platform:"Shopee",price:126762,sold:28003,rating:4.87,pct:null,kw:"regulator gas lpg kompor gas triple lock pengunci regulator tabung gas dapur aman anti bocor",src:"LarisID snapshot 7 Des 2026 (ulasan), Home And Lights Store"},
{name:"REGULATOR KOMPOR GAS ELPIJI DESTEC COM-U12RM TEKANAN RENDAH",cat:"Dapur",platform:"Shopee",price:105000,sold:17953,rating:4.83,pct:null,kw:"regulator gas elpiji lpg kompor tekanan rendah regulator tabung gas dapur aman",src:"LarisID snapshot 7 Des 2026 (ulasan), Restu jaya"},
{name:"B-TORCH Wajan Kwalik Crepes Maker Cetakan Kulit Lumpia Risol Anti Lengket",cat:"Dapur",platform:"Shopee",price:106000,sold:9160,rating:4.83,pct:null,kw:"wajan kwalik crepes maker cetakan kulit lumpia risol anti lengket wajan terbalik alat masak dapur",src:"LarisID snapshot 7 Des 2026 (ulasan), B-TORCH KITCHEN HOUSEWARE"},
{name:"Le Ding Ding Tumblr Termos Tahan Panas dan Dingin Stainless Steel Bottle",cat:"Rumah Tangga",platform:"Shopee",price:99000,sold:76908,rating:4.87,pct:null,kw:"tumbler termos botol minum stainless tahan panas dingin tumbler kopi air minum travel official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Le Ding Ding Official Store"},
{name:"FJbottle SR2101 Botol Minum Tumbler Olahraga Stainless Steel 1 Liter",cat:"Rumah Tangga",platform:"Shopee",price:188000,sold:35465,rating:4.92,pct:null,kw:"botol minum tumbler 1 liter stainless olahraga gym tahan panas dingin tempat air minum official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), FJbottle Official Store"},
{name:"Rosca JoraJug Tumbler Stainless 1 Liter Botol Minum Tahan Panas Dingin",cat:"Rumah Tangga",platform:"Shopee",price:219000,sold:31767,rating:4.94,pct:null,kw:"tumbler 1 liter botol minum stainless tahan panas dingin termos air minum kopi official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Rosca Official Store"},
{name:"Karpet Turki Ostrich Jazmine 190x240cm Permadani Turki",cat:"Rumah Tangga",platform:"Shopee",price:83202,sold:74241,rating:4.8,pct:null,kw:"karpet lantai permadani turki ruang tamu karpet besar alas lantai dekorasi rumah",src:"LarisID snapshot 7 Des 2026 (ulasan), MayKitchenware"},
{name:"Cosmo Love Karpet Busa Malaysia Arizona Motif Minimalis 140x190cm",cat:"Rumah Tangga",platform:"Shopee",price:239900,sold:40914,rating:4.88,pct:null,kw:"karpet busa malaysia karpet lantai minimalis ruang tamu alas duduk dekorasi rumah official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Arizona Carpet Official Shop"},
{name:"GORDEN BLACKOUT PREMIUM POLOS TEBAL",cat:"Rumah Tangga",platform:"Shopee",price:68250,sold:34346,rating:4.85,pct:null,kw:"gorden blackout tirai jendela pintu polos tebal hordeng kamar anti cahaya dekorasi rumah",src:"LarisID snapshot 7 Des 2026 (ulasan), ALESHA_GORDEN"},
{name:"Lipat Storage Box 66L 110L Tahan Lembab Kotak Penyimpanan Serbaguna",cat:"Rumah Tangga",platform:"Shopee",price:59900,sold:53681,rating:4.86,pct:null,kw:"storage box kotak penyimpanan lipat organizer baju mainan tempat simpan barang rumah tangga",src:"LarisID snapshot 7 Des 2026 (ulasan), LOVE LIFE HOME"},
{name:"ABC BEAR 110L Storage Box Besar Kotak Penyimpanan Baju",cat:"Rumah Tangga",platform:"Shopee",price:103160,sold:33296,rating:4.89,pct:null,kw:"storage box besar 110 liter kotak penyimpanan baju organizer lipat tempat simpan pakaian official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), ABC Bear Official Store"},
{name:"Nutrimax Vitamin Vit D3 1000 IU Memenuhi Kebutuhan Vitamin D",cat:"Kesehatan",platform:"Shopee",price:72000,sold:64223,rating:4.91,pct:null,kw:"vitamin d3 1000 iu suplemen tulang imun daya tahan tubuh vitamin kesehatan official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Nutrimax Official Store"},
{name:"BLACKMORES BIO D3 1000 IU BPOM KALBE 60 CLEAR CAPSULE",cat:"Kesehatan",platform:"Shopee",price:118200,sold:39175,rating:4.95,pct:null,kw:"vitamin d3 blackmores suplemen tulang imun kapsul vitamin kesehatan bpom official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), VitaminDiskon Official Shop"},
{name:"Blackmores Odourless Fish Oil 1000 BPOM Kalbe 30 Caps Suplemen Omega 3",cat:"Kesehatan",platform:"Shopee",price:106800,sold:29613,rating:4.95,pct:null,kw:"minyak ikan omega 3 fish oil blackmores suplemen jantung otak kapsul kesehatan official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), VitaminDiskon Official Shop"},
{name:"Sinocare BA-801 Tensimeter Monitor Tekanan Harian Alat Tensi Darah Digital",cat:"Kesehatan",platform:"Shopee",price:233500,sold:86881,rating:4.88,pct:null,elek:true,kw:"tensimeter digital alat tensi darah pengukur tekanan darah lengan kesehatan lansia official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Sinocare Official Shop"},
{name:"Omron Tensimeter Digital",cat:"Kesehatan",platform:"Shopee",price:414000,sold:59356,rating:4.94,pct:null,elek:true,kw:"tensimeter omron digital alat tensi darah pengukur tekanan darah akurat kesehatan official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Omron Official Shop"},
{name:"Alat Cek Easy Touch GCU 3 in 1 Gula Darah Kolesterol Asam Urat",cat:"Kesehatan",platform:"Shopee",price:225000,sold:39046,rating:4.87,pct:null,elek:true,kw:"alat cek gula darah kolesterol asam urat gcu 3 in 1 alat tes darah kesehatan diabetes",src:"LarisID snapshot 7 Des 2026 (ulasan), Primecare"},
{name:"Alat Cek 3in1 Elvasense Gula Darah Kolesterol dan Asam Urat",cat:"Kesehatan",platform:"Shopee",price:210600,sold:29284,rating:4.91,pct:null,elek:true,kw:"alat cek gula darah kolesterol asam urat 3in1 alat tes darah kesehatan diabetes official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Elvasense Official Shop"},
{name:"Besty 130Pcs Blok Bangunan Batang Magnetik Magnet Stick Magnetic Building",cat:"Mainan",platform:"Shopee",price:70100,sold:5682,rating:4.85,pct:null,kw:"mainan magnet balok bangunan edukasi anak magnetic stick montessori susun balok official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Besty Official Store"},
{name:"Mainan Edukasi Anak Papan Balok Warna Geometri Bertingkat",cat:"Mainan",platform:"Shopee",price:54999,sold:5433,rating:4.87,pct:null,kw:"mainan edukasi papan balok geometri warna montessori anak belajar bentuk susun balok kayu",src:"LarisID snapshot 7 Des 2026 (ulasan), mainan alfaqih"},
{name:"FUNTOY DIY Mainan Magnet Stick Balls Magnetic Building Blocks",cat:"Mainan",platform:"Shopee",price:51410,sold:11325,rating:4.85,pct:null,kw:"mainan magnet anak magnetic building blocks edukasi susun balok magnet montessori stem",src:"LarisID snapshot 7 Des 2026 (ulasan), FUNTOY"},
{name:"Mainan Edukasi Anak Keluarga Permainan Papan Kayu Ular Tangga Family Game",cat:"Mainan",platform:"Shopee",price:48000,sold:3993,rating:4.82,pct:null,kw:"ular tangga kayu board game permainan papan keluarga mainan edukasi anak family game",src:"LarisID snapshot 7 Des 2026 (ulasan), Toko DnD"},
{name:"Mainan Anak Tower Stacko Menara Balok Susun Permainan Seru Keluarga",cat:"Mainan",platform:"Shopee",price:59900,sold:3846,rating:4.8,pct:null,kw:"tower stacko menara balok susun mainan keluarga board game anak permainan seru",src:"LarisID snapshot 7 Des 2026 (ulasan), Junior Toys"},
{name:"HAFEZ Restorer Pengkilap dan Penghitam Body Motor",cat:"Otomotif",platform:"Shopee",price:53500,sold:107380,rating:4.86,pct:null,kw:"penghitam body motor pengkilap motor restorer perawatan motor body kasar kinclong official store toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Hafez Official Store"},
{name:"Master Chain Cleaner 500ml Pembersih Rantai Sepeda Motor Mesin",cat:"Otomotif",platform:"Shopee",price:36800,sold:3534,rating:4.87,pct:null,kw:"chain cleaner pembersih rantai motor sepeda cairan pembersih gear anti karat perawatan motor",src:"LarisID snapshot 7 Des 2026 (ulasan), cetakabc"},
{name:"KOBY Pembersih Rantai Motor Chain Cleaner Cairan Anti Karat Penghilang Karat",cat:"Otomotif",platform:"Shopee",price:124382,sold:3556,rating:4.87,pct:null,kw:"chain cleaner pembersih rantai motor cairan anti karat penghilang karat perawatan rantai gear",src:"LarisID snapshot 7 Des 2026 (ulasan), acechaceofficial.id"},
{name:"jas hujan KANGAROO RAINCOAT saku Anti Bocor kantung Kangguru Setelan",cat:"Otomotif",platform:"Shopee",price:129000,sold:45964,rating:4.87,pct:null,kw:"jas hujan setelan motor anti bocor raincoat pria wanita jaket celana hujan berkendara",src:"LarisID snapshot 7 Des 2026 (ulasan), Guyur official"},
{name:"RAINCOAT JAS HUJAN ORENZ SETELAN PRIA WANITA BAHAN PVC TEBAL LENTUR ANTI REMBES",cat:"Otomotif",platform:"Shopee",price:80200,sold:36577,rating:4.8,pct:null,kw:"jas hujan setelan pvc tebal anti rembes raincoat motor pria wanita jaket celana hujan",src:"LarisID snapshot 7 Des 2026 (ulasan), Premium Raincoat Store"},
{name:"Biji Kopi Bubuk Arabika Gayo Aceh Arabica Coffee Bean Single Origin",cat:"Makanan",platform:"Shopee",price:89900,sold:16702,rating:4.93,pct:null,kw:"kopi arabika gayo aceh biji kopi bubuk single origin kopi specialty sangrai makanan minuman official shop toko resmi",src:"LarisID snapshot 7 Des 2026 (ulasan), Sakha Coffee Official Shop"},
{name:"Kopi Arabika Aceh Gayo 200 Gram BUBUK BIJI Arabica Premium Coffee",cat:"Makanan",platform:"Shopee",price:82000,sold:7119,rating:4.86,pct:null,kw:"kopi arabika gayo 200 gram biji kopi bubuk premium kopi aceh makanan minuman",src:"LarisID snapshot 7 Des 2026 (ulasan), Sentra Kopi"},
{name:"Arabica Ciwidey Honey",cat:"Makanan",platform:"Shopee",price:61100,sold:5200,rating:4.93,pct:null,kw:"kopi arabika ciwidey honey biji kopi bubuk single origin kopi jawa barat makanan minuman",src:"LarisID snapshot 7 Des 2026 (ulasan), Genesis_Coffee"},
{name:"Celo Prime Luminous Glass Skin Whitening Set (big Size)",cat:"Skincare",platform:"TikTok Shop",price:894860,sold:7700,rating:4.9,pct:7,kw:"skincare set pemutih wajah glowing glass skin perawatan kulit cerah paket wajah",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"CELIMAX The Vita-A Retinal Shot Tightening Booster 15ml",cat:"Skincare",platform:"TikTok Shop",price:168081,sold:1200,rating:4.9,pct:5,kw:"serum retinal anti aging kerutan kencang wajah booster skincare perawatan kulit malam",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"FACETOLOGY Triple Care 5% Panthenol Barrier Boost Gel",cat:"Skincare",platform:"TikTok Shop",price:40109,sold:3500,rating:4.9,pct:5,kw:"moisturizer gel panthenol skin barrier pelembab wajah kulit sensitif jerawat skincare",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Focallure All Moments 8-color Eyeshadow Palette",cat:"Skincare",platform:"TikTok Shop",price:127668,sold:1200,rating:4.9,pct:5,kw:"eyeshadow palette makeup mata perona mata pigmented riasan wajah kosmetik",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Hiron by Seratin Catok Rambut Wanita 2 in 1 Curly",cat:"Gadget",platform:"TikTok Shop",price:250314,sold:1800,rating:4.9,pct:1,kw:"catokan rambut curly keriting pelurus rambut wanita alat styling rambut gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"GOOJODOQ Digital Capacitive Stylus for iPad 2018-2022",cat:"Gadget",platform:"TikTok Shop",price:145762,sold:774,rating:4.9,pct:8,kw:"stylus pen ipad pensil digital tablet gambar tulis layar sentuh gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"DJI Osmo Action 5 PRO Action Camera",cat:"Gadget",platform:"TikTok Shop",price:5177167,sold:60,rating:4.8,pct:1,kw:"kamera aksi action cam vlog motovlog kamera sport waterproof rekam video gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Garmin Vivoactive 5 Black/Slate",cat:"Gadget",platform:"TikTok Shop",price:3468000,sold:50,rating:4.9,pct:2,kw:"smartwatch jam tangan pintar olahraga lari fitness gps kesehatan detak jantung gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Eggel Fortis 4 Portable Party Speaker with RGB Lights",cat:"Gadget",platform:"TikTok Shop",price:2713456,sold:136,rating:4.9,pct:3,kw:"speaker bluetooth portable bass karaoke lampu rgb pesta musik salon aktif gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Eggel Fortis 2 Portable Party Bluetooth Speaker with RGB",cat:"Gadget",platform:"TikTok Shop",price:1276186,sold:97,rating:4.9,pct:3,kw:"speaker bluetooth portable bass karaoke lampu rgb pesta musik gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Hollyland Lark A1 Wireless Microphone for Android/iOS",cat:"Gadget",platform:"TikTok Shop",price:783103,sold:58,rating:4.9,pct:5,kw:"mic wireless mikrofon nirkabel clip on content creator live streaming rekam suara gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"DANYCASE Magnetic Bluetooth Keyboard",cat:"Gadget",platform:"TikTok Shop",price:122163,sold:846,rating:4.8,pct:10,kw:"keyboard bluetooth ipad casing keyboard magnetik tablet ngetik wireless gadget laptop",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Eggel Home 3 Portable Bluetooth Speaker with Karaoke",cat:"Gadget",platform:"TikTok Shop",price:1205303,sold:132,rating:4.9,pct:3,kw:"speaker bluetooth karaoke portable bass musik rumah pesta mic gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Apple iPhone 15 128GB Original Brand New in Box",cat:"Gadget",platform:"TikTok Shop",price:13333333,sold:105,rating:4.9,pct:1,kw:"iphone hp apple smartphone garansi resmi handphone kamera ponsel gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"JBL Partybox Stage 320 Black Portable Party Speaker",cat:"Gadget",platform:"TikTok Shop",price:8196000,sold:10,rating:5.0,pct:1,kw:"speaker jbl party bass besar karaoke pesta musik bluetooth roda gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"UGREEN Charger MFI For iPhone Lightning Fast Charging 10W",cat:"Gadget",platform:"TikTok Shop",price:279380,sold:597,rating:4.9,pct:3,kw:"charger iphone kabel lightning fast charging casan adaptor pengisi daya hp gadget",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Xora Vela S Hijab Instan Bandana",cat:"Fashion",platform:"TikTok Shop",price:55165,sold:7300,rating:4.9,pct:6,kw:"hijab instan bandana kerudung jilbab soft pad muslimah bergo simpel fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Diario Mukena Dewasa Rayon Lunara 2 in 1",cat:"Fashion",platform:"TikTok Shop",price:224371,sold:1000,rating:4.9,pct:5,kw:"mukena dewasa rayon alat sholat wanita adem jumbo traveling ibadah fashion muslim",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"KUKAI Maje Cardigan Women's Elegant Knit Cardigan",cat:"Fashion",platform:"TikTok Shop",price:376978,sold:182,rating:5.0,pct:5,kw:"cardigan rajut wanita knit outer elegan sweater perempuan baju hangat fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Diario Mukena Dewasa Traveling Gardenia 2 in 1",cat:"Fashion",platform:"TikTok Shop",price:245800,sold:481,rating:4.9,pct:6,kw:"mukena traveling dewasa rayon alat sholat wanita adem pouch ibadah fashion muslim",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"SHAFEEN Bergo Instan Soraya Karet Dagu Kaos Rayon",cat:"Fashion",platform:"TikTok Shop",price:15078,sold:7400,rating:4.8,pct:10,kw:"bergo instan hijab dagu kerudung jilbab harian muslimah rayon adem fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Denayawear BodyFit O-Neck Lengan Pendek Premium",cat:"Fashion",platform:"TikTok Shop",price:51170,sold:2000,rating:4.8,pct:10,kw:"kaos wanita lengan pendek bodyfit basic tee atasan perempuan katun premium baju fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Denayawear RegulerFit Loose Tee Longsleeve Premium",cat:"Fashion",platform:"TikTok Shop",price:58509,sold:1400,rating:4.8,pct:10,kw:"kaos wanita lengan panjang loose tee atasan perempuan katun premium hijab friendly baju fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Jena Set Rayon Twill Polos",cat:"Fashion",platform:"TikTok Shop",price:110479,sold:2100,rating:4.8,pct:6,kw:"one set wanita setelan rayon twill baju celana casual jumbo adem fashion",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"HARGA SPESIAL Royco Bumbu Kaldu Ayam 220G Isi 5",cat:"Makanan",platform:"TikTok Shop",price:53487,sold:783,rating:4.9,pct:5,kw:"bumbu kaldu ayam royco penyedap masakan dapur gurih masak makanan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Kopi Luwak Gula Renceng 10x25gr 10 pcs Carton",cat:"Makanan",platform:"TikTok Shop",price:184044,sold:408,rating:4.9,pct:8,kw:"kopi luwak gula renceng sachet kopi hitam instan karton grosir warung makanan minuman",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Kopi Kapal Api 10 Dus 120 Renceng 1200 Pcs",cat:"Makanan",platform:"TikTok Shop",price:904871,sold:1100,rating:4.9,pct:1,kw:"kopi kapal api special mix renceng dus karton grosir sachet kopi gula warung makanan minuman",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Paket Hemat Nori Boom 5 Rasa 1 Dus Isi 5 Box",cat:"Makanan",platform:"TikTok Shop",price:106033,sold:121,rating:5.0,pct:2,kw:"nori rumput laut snack camilan anak seaweed dus grosir jajanan makanan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Roove Collagen Drink 2 Pouch Free 10 Sachet Best Deal",cat:"Kesehatan",platform:"TikTok Shop",price:567973,sold:222,rating:5.0,pct:18,kw:"collagen drink minuman kolagen kulit cerah glowing sachet suplemen kecantikan kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Asthin Force 12 1 strip 10 kapsul",cat:"Kesehatan",platform:"TikTok Shop",price:150896,sold:212,rating:4.9,pct:10,kw:"suplemen daya tahan tubuh kapsul astaxanthin vitamin imun kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"2 Box Etawaku Platinum Reguler 200 Gram Susu",cat:"Kesehatan",platform:"TikTok Shop",price:178913,sold:138,rating:4.9,pct:10,kw:"susu kambing etawa bubuk tulang sendi asam urat herbal kesehatan makanan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"TrailTop Dumbbell Set 20KG & 40KG Peralatan Fitness",cat:"Kesehatan",platform:"TikTok Shop",price:240270,sold:222,rating:4.8,pct:6,kw:"dumbbell set barbel adjustable alat fitness gym angkat beban olahraga rumah kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Juvathione With Vitamin D Glutathione",cat:"Kesehatan",platform:"TikTok Shop",price:288596,sold:349,rating:4.9,pct:5,kw:"suplemen glutathione vitamin d zinc kulit cerah kapsul pencerah antioksidan kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Paket 10 LAMBUNG CERIA New Formula dr. Zaidul Akbar",cat:"Kesehatan",platform:"TikTok Shop",price:216131,sold:367,rating:5.0,pct:5,kw:"minuman herbal lambung gerd maag asam lambung sereal jsr sachet kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Meprothion 500 10 Tablet Suplemen Antioksidan",cat:"Kesehatan",platform:"TikTok Shop",price:108381,sold:278,rating:5.0,pct:7,kw:"suplemen glutathione antioksidan kulit cerah tablet vitamin kecantikan kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Hoptech Dumbbell Set 20KG-40KG Adjustable",cat:"Kesehatan",platform:"TikTok Shop",price:280526,sold:19,rating:4.9,pct:6,kw:"dumbbell set barbel adjustable alat fitness gym angkat beban home gym kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"ChildLife Liquid Calcium with Magnesium 474ml",cat:"Bayi",platform:"TikTok Shop",price:718621,sold:29,rating:5.0,pct:10,kw:"vitamin anak kalsium magnesium cair pertumbuhan tulang suplemen balita bayi kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"Interlac Drops 5 ml Vitamin Probiotik Halodoc",cat:"Bayi",platform:"TikTok Shop",price:348837,sold:43,rating:5.0,pct:6,kw:"probiotik bayi tetes pencernaan anak vitamin drops kolik diare kesehatan",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"HOOUM 2 in 1 Seasoning Jar Tempat Bumbu Kaca 300ml",cat:"Dapur",platform:"TikTok Shop",price:36154,sold:39,rating:4.9,pct:10,kw:"tempat bumbu kaca toples bumbu dapur kedap udara wadah garam gula peralatan masak",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
{name:"KiiP SC18 Car Charger 4 in 1 Super Fast Charging PD 117W",cat:"Otomotif",platform:"TikTok Shop",price:330781,sold:64,rating:5.0,pct:7,kw:"car charger mobil fast charging kabel retractable cas hp mobil aksesoris mobil otomotif",src:"TokConnect 17-23 Des 2026, rating TikTok Shop ID"},
 // Refresh 29 Des 2026: CekDeal katalog Shopee 22 Des 2026 + TokConnect 30 hari s.d. 23 Des 2026 (rating dicek dari listing publik produk yang sama)
{name:"SKINTIFIC Peptide Brightening Lip Serum",cat:"Skincare",platform:"Shopee",price:87000,sold:434000,rating:4.9,pct:null,kw:"lip serum bibir cerah glossy lembap plump peptide perawatan bibir skincare makeup official skintific",src:"CekDeal, katalog Shopee 22 Des 2026"},
{name:"Glad2Glow 2pcs Skincare Paket Moisturizer + Serum",cat:"Skincare",platform:"Shopee",price:68300,sold:428000,rating:4.9,pct:null,kw:"paket skincare moisturizer serum pelembab wajah cerah glowing glad2glow perawatan kulit wanita official",src:"CekDeal, katalog Shopee 22 Des 2026"},
{name:"Wardah Crystal Secret All Series",cat:"Skincare",platform:"Shopee",price:37620,sold:410000,rating:4.9,pct:null,kw:"serum wajah flek hitam bekas jerawat crystal secret wardah mencerahkan glowing skincare official",src:"CekDeal, katalog Shopee 22 Des 2026"},
{name:"Oz- Exclusive Live Fitrop Mukena Silk Jaguar Ameera Silk",cat:"Fashion",platform:"TikTok Shop",price:598643,sold:30352,rating:4.8,pct:7,kw:"mukena silk jaguar ameera renda bordir mewah alat sholat wanita adem jumbo ibadah fashion muslim premium",src:"TokConnect 30 hari s.d. 29 Des 2026 (estimasi unit), rating 4,8 listing Tokopedia produk sama dicek 29 Des 2026"},
{name:"HB Dosting Kuadrat 250 ml - AA Bericos GSH Body Lotion",cat:"Skincare",platform:"TikTok Shop",price:185049,sold:43000,rating:4.9,pct:10,kw:"body lotion pemutih badan dosting kuadrat daviena handbody pencerah kulit glowing perawatan tubuh wanita",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,9 katalog Shopee dibaca 22 Des 2026"},
{name:"MOSSÈRU Cleanser Gel to Cream with Brightening Beads",cat:"Skincare",platform:"TikTok Shop",price:144905,sold:58000,rating:4.9,pct:1,kw:"cleanser facial wash sabun cuci muka gel brightening beads mencerahkan pembersih wajah skincare mosseru official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,9 listing Shopee Mossèru Official Store dicek 29 Des 2026"},
 // Refresh 29 Des 2026 (2): CekDeal katalog Shopee + LarisID snapshot 7 Des 2026 (ulasan) + TokConnect TikTok Shop (30 hari s.d. 23 Des 2026 / periode 17-23 Des 2026), rating TikTok dicek dari listing publik produk yang sama 29 Des 2026
{name:"Glad2Glow Pomegranate Niacinamide Brightening Moisturizer",cat:"Skincare",platform:"Shopee",price:42900,sold:1300000,rating:4.9,pct:null,kw:"moisturizer pelembab wajah cerah glowing niacinamide pomegranate glad2glow cream wajah skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"Glad2Glow Blueberry Ceramide Low pH Gel Cleanser",cat:"Skincare",platform:"Shopee",price:47000,sold:746000,rating:4.9,pct:null,kw:"facial wash sabun cuci muka gel cleanser ceramide blueberry low ph glad2glow pembersih wajah skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"SCORA Tone Up Cream Series 30 Gr",cat:"Skincare",platform:"Shopee",price:34900,sold:628000,rating:4.9,pct:null,kw:"tone up cream krim pencerah wajah instan scora makeup base skincare wanita official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"Skintific Clay Mask Stick Series",cat:"Skincare",platform:"Shopee",price:113000,sold:550000,rating:4.9,pct:null,kw:"clay mask stick masker wajah lumpur pori komedo jerawat skintific skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"BIOAQUA 7X Ceramide Skin Barrier Repair Moisturizer Cream 50g",cat:"Skincare",platform:"Shopee",price:44999,sold:498000,rating:4.9,pct:null,kw:"moisturizer cream pelembab wajah ceramide skin barrier bioaqua krim wajah kering skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"PONDS Age Miracle Day Cream 50gr",cat:"Skincare",platform:"Shopee",price:130400,sold:409000,rating:4.9,pct:null,kw:"day cream krim siang anti aging kerutan ponds age miracle pelembab wajah skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"Skintific Niacinamide Brightening Mask 30 pcs",cat:"Skincare",platform:"Shopee",price:147000,sold:173000,rating:4.9,pct:null,kw:"sheet mask masker wajah niacinamide brightening cerah glowing skintific isi 30 skincare official",src:"CekDeal, katalog Shopee dicek 29 Des 2026"},
{name:"SCARLETT Fragrance Brightening Body Lotion 300ml",cat:"Skincare",platform:"Shopee",price:54400,sold:135522,rating:4.92,pct:null,kw:"body lotion handbody pencerah badan wangi scarlett lotion pemutih kulit perawatan tubuh official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Lavojoy Let It Glow Daily Shine Body Serum",cat:"Skincare",platform:"Shopee",price:67100,sold:114068,rating:4.85,pct:null,kw:"body serum serum badan pencerah glowing lavojoy handbody perawatan kulit tubuh official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Sea Makeup Stayput Glow Fix Setting Spray 100ml",cat:"Skincare",platform:"Shopee",price:67500,sold:69464,rating:4.93,pct:null,kw:"setting spray makeup tahan lama glow fix sea makeup semprotan pengunci makeup wajah official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Azarine Calm My Acne Sunscreen Moisturiser SPF35 PA+++",cat:"Skincare",platform:"Shopee",price:38750,sold:259003,rating:4.87,pct:null,kw:"sunscreen tabir surya wajah berjerawat spf 35 azarine calm my acne skincare official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"The Originote Special Bundle 5in1 Skincare Set",cat:"Skincare",platform:"Shopee",price:117000,sold:160624,rating:4.87,pct:null,kw:"paket skincare set 5in1 bundle originote serum moisturizer cleanser perawatan wajah official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Facerinna Niacinamide Brightening Sunscreen SPF50 PA++++",cat:"Skincare",platform:"Shopee",price:108500,sold:39483,rating:4.91,pct:null,kw:"sunscreen spf 50 pa++++ niacinamide brightening tabir surya wajah facerinna skincare official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Mama's Choice Body Lotion Baby & Anak",cat:"Bayi",platform:"Shopee",price:68900,sold:29045,rating:4.92,pct:null,kw:"body lotion bayi anak pelembab kulit bayi mama choice lotion baby perawatan bayi official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"AMENA Blouse Kemeja Atasan Wanita Rayon",cat:"Fashion",platform:"Shopee",price:57230,sold:36718,rating:4.87,pct:null,kw:"blouse kemeja atasan wanita rayon adem baju kerja wanita amena fashion muslim",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"JEAN BLOUSE Atasan Wanita Casual",cat:"Fashion",platform:"Shopee",price:139000,sold:32264,rating:4.86,pct:null,kw:"blouse atasan wanita casual kemeja wanita baju kantor wanita fashion jean blouse",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Elseve Hair Care Shampoo + Conditioner Paket 2 pcs",cat:"Skincare",platform:"Shopee",price:143800,sold:21720,rating:4.89,pct:null,kw:"shampoo conditioner paket perawatan rambut elseve loreal sampo rambut rusak kering official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Makarizo Professional Salon Daily Conditioner 200 mL",cat:"Skincare",platform:"Shopee",price:39100,sold:19322,rating:4.93,pct:null,kw:"conditioner rambut salon makarizo pelembut rambut kering rusak perawatan rambut official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Lifree Pants Popok Celana Dewasa Isi 20 pcs",cat:"Kesehatan",platform:"Shopee",price:97899,sold:202740,rating:4.91,pct:null,kw:"popok celana dewasa lifree pants pampers orang tua lansia isi 20 kesehatan official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Sweety Bronze Diaper Pants",cat:"Bayi",platform:"Shopee",price:47782,sold:45117,rating:4.88,pct:null,kw:"popok bayi celana sweety bronze diaper pants pampers bayi murah official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"SENSI Dry Pants Popok Bayi",cat:"Bayi",platform:"Shopee",price:50500,sold:61030,rating:4.91,pct:null,kw:"popok bayi celana sensi dry pants pampers bayi kering official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Timbangan Dapur Digital 10kg",cat:"Dapur",platform:"Shopee",price:34900,sold:57269,rating:4.85,pct:null,kw:"timbangan dapur digital 10kg kitchen scale timbangan kue bahan masak elektronik dapur",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"OHSOME Mainan Brick Balok Susun Anak DIY 280pcs",cat:"Mainan",platform:"Shopee",price:59900,sold:106807,rating:4.92,pct:null,kw:"mainan brick balok susun anak diy lego balok bangunan edukasi anak 280 pcs ohsome",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"WD Mainan Tenda Princess Anak",cat:"Mainan",platform:"Shopee",price:143000,sold:26473,rating:4.83,pct:null,kw:"tenda mainan anak princess rumah rumahan anak perempuan mainan tenda lipat",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Logitech B175 Mouse Wireless",cat:"Gadget",platform:"Shopee",price:138900,sold:145096,rating:4.9,pct:null,elek:true,kw:"mouse wireless logitech b175 mouse laptop komputer tanpa kabel gadget official",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Rak Piring Wastafel Dapur Stainless Steel",cat:"Dapur",platform:"Shopee",price:298999,sold:40293,rating:4.84,pct:null,kw:"rak piring wastafel dapur stainless steel rak cuci piring pengering piring sink dapur",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"Koper 20 Inch Polo Fiber",cat:"Fashion",platform:"Shopee",price:208550,sold:24548,rating:4.81,pct:null,kw:"koper 20 inch polo fiber koper kabin pesawat travel bagasi roda fashion",src:"LarisID, snapshot 7 Des 2026 (ulasan), dicek 29 Des 2026"},
{name:"COD HALAL I WILLONG Isi 2 Pcs Keripik Kentang Total 360gr",cat:"Makanan",platform:"TikTok Shop",price:28922,sold:166000,rating:4.8,pct:10,kw:"keripik kentang i willong snack kentang gurih cemilan viral makanan ringan halal",src:"TokConnect 30 hari s.d. 29 Des 2026 (estimasi unit), rating 4,8 listing TikTok Shop by Tokopedia dicek 29 Des 2026"},
{name:"Screamous Kaos T-Shirt REGULAR DANBOWL ZACK 290",cat:"Fashion",platform:"TikTok Shop",price:145462,sold:20000,rating:4.91,pct:9,kw:"kaos tshirt pria distro screamous danbowl baju kaos regular fashion pria official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,91 listing Shopee official dicek 29 Des 2026"},
{name:"Ellyarsy Cetar Dress Set Hijab Voal Pattern Exclusive",cat:"Fashion",platform:"TikTok Shop",price:2565235,sold:2500,rating:4.9,pct:3,kw:"dress set hijab voal pattern gamis set hijab mewah ellyarsy fashion muslim wanita premium",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,9 listing TikTok Shop by Tokopedia dicek 29 Des 2026"},
{name:"KUKAI Estelle Cardigan Women's Classy Knit Cardigan",cat:"Fashion",platform:"TikTok Shop",price:327178,sold:5000,rating:4.9,pct:6,kw:"cardigan knit wanita elegan kukai estelle sweater rajut wanita fashion korea premium",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,9 listing TikTok Shop by Tokopedia dicek 29 Des 2026"},
{name:"KUKAI Celeste Cardigan Women's Classy Knit Cardigan with Beads",cat:"Fashion",platform:"TikTok Shop",price:375000,sold:10000,rating:4.9,pct:null,kw:"cardigan knit wanita mote beads kukai celeste sweater rajut elegan fashion wanita premium",src:"Listing TikTok Shop by Tokopedia terjual 10rb+, rating 4,9 dicek 29 Des 2026"},
{name:"Eggel Terra 3 Max Waterproof Bluetooth Speaker with RGB",cat:"Gadget",platform:"TikTok Shop",price:984204,sold:1600,rating:4.96,pct:3,kw:"speaker bluetooth waterproof eggel terra 3 max rgb speaker portable outdoor gadget official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,96 listing Shopee official dicek 29 Des 2026"},
{name:"FOCALLURE Super Brand Day 10PCS Exclusive Makeup Set",cat:"Skincare",platform:"TikTok Shop",price:357618,sold:5300,rating:4.9,pct:3,kw:"makeup set 10 pcs focallure paket makeup lengkap kosmetik wanita official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,9 listing Tokopedia/TikTok dicek 29 Des 2026"},
{name:"MOSSÈRU Dandruff Treatment Shampoo with Piroctone",cat:"Skincare",platform:"TikTok Shop",price:119772,sold:21000,rating:4.92,pct:1,kw:"shampoo anti ketombe dandruff mosseru sampo rambut berketombe perawatan rambut official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,92 listing Shopee official dicek 29 Des 2026"},
{name:"No Void Minds Marvel Edition Latveria Formlock T-Shirt",cat:"Fashion",platform:"TikTok Shop",price:296097,sold:8200,rating:4.8,pct:10,kw:"kaos tshirt marvel latveria no void minds formlock baju distro pria fashion official",src:"TokConnect 30 hari s.d. 23 Des 2026 (estimasi unit), rating 4,8 listing Tokopedia/TikTok dicek 29 Des 2026"},
{name:"Genius Nicer Dicer Plus Set Alat Potong Sayur",cat:"Dapur",platform:"TikTok Shop",price:82447,sold:282,rating:4.9,pct:5,kw:"alat potong sayur nicer dicer plus pemotong buah sayuran serbaguna dapur pisau set",src:"TokConnect TikTok Shop periode 17-23 Des 2026 (estimasi unit), rating 4,9 listing Tokopedia/TikTok dicek 29 Des 2026"},
{name:"JIB Silicone Utensil Set Spatula Silikon 12 pcs",cat:"Dapur",platform:"TikTok Shop",price:203067,sold:75,rating:4.9,pct:6,kw:"spatula silikon set utensil dapur jib sutil silikon tahan panas peralatan masak set",src:"TokConnect TikTok Shop periode 17-23 Des 2026 (estimasi unit), rating 4,9 listing Tokopedia/TikTok dicek 29 Des 2026"},
{name:"El Luna Stik Sukun Mentega Grade A",cat:"Makanan",platform:"TikTok Shop",price:23644,sold:4500,rating:4.8,pct:7,kw:"stik sukun mentega grade a el luna keripik sukun cemilan gurih snack viral",src:"TokConnect TikTok Shop periode 17-23 Des 2026 (estimasi unit), rating 4,8 listing TikTok Shop by Tokopedia varian Grade A dicek 29 Des 2026"},
{name:"BASO Echo93 KEJU Isi 5 Butir Chili Oil",cat:"Makanan",platform:"TikTok Shop",price:31567,sold:3000,rating:4.9,pct:6,kw:"bakso keju lumer echo93 baso isi keju chili oil makanan frozen viral",src:"TokConnect TikTok Shop periode 17-23 Des 2026 (estimasi unit), rating 4,9 listing Tokopedia/TikTok dicek 29 Des 2026"},
{name:"KIME Luminizing Jeju Brightening Soap 100GR Buy 1 Box Get 2 Sabun",cat:"Skincare",platform:"TikTok Shop",price:26358,sold:13798,rating:4.8,pct:null,kw:"sabun batang pencerah badan wajah glowing kime jeju brightening soap niacinamide pemutih kulit ketiak flek hitam sabun mandi viral",src:"MercuryRank TikTok Shop ID #2 harian 1 Jan 2027 (estimasi 13.798 unit 1 hari), rating 4,8 listing resmi Kime Skincare Shop dicek 30 Des 2026"},
{name:"Secret Clean Propolis Feminine Wash Romantic Love 50ml",cat:"Kesehatan",platform:"TikTok Shop",price:15443,sold:6813,rating:4.8,pct:null,kw:"sabun kewanitaan miss v feminine wash secret clean propolis perawatan kewanitaan antibakteri manjakani niacinamide pembersih area kewanitaan wanita",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 (estimasi unit 1 hari), rating 4,8 listing Tokopedia/TikTok dicek 30 Des 2026"},
{name:"Glad2Glow Flawless Blurring Skin Tint Foundation",cat:"Skincare",platform:"TikTok Shop",price:40372,sold:4243,rating:4.9,pct:null,kw:"skin tint foundation glad2glow flawless blurring makeup wajah concealer bedak coverage natural soft matte oil control kosmetik wanita viral",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 23 (estimasi unit 1 hari), rating 4,90 listing Shopee official dicek 30 Des 2026"},
{name:"NPURE Acne Clear Pad Cica Exfoliating Pad Kapas Eksfoliasi",cat:"Skincare",platform:"TikTok Shop",price:22511,sold:4214,rating:4.9,pct:null,kw:"exfoliating pad kapas eksfoliasi npure acne clear pad cica licorice wajah berjerawat komedo bruntusan skincare peeling pad viral",src:"MercuryRank TikTok Shop ID harian 31 Des 2026 (estimasi unit 1 hari), rating 4,9 listing Tokopedia/TikTok dicek 30 Des 2026"},
{name:"Glad2Glow Tinted Tone Up Cream Brightening Day Cream",cat:"Skincare",platform:"TikTok Shop",price:43134,sold:3881,rating:4.87,pct:null,kw:"tone up cream glad2glow day cream pelembab wajah cerah instan niacinamide panthenol moisturizer glowing makeup base wanita skincare",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 (estimasi unit 1 hari), rating 4,87 listing Shopee official dicek 30 Des 2026"},
{name:"DAZZLE ME Ink-Vinyl Lip Lacquer Lip Cream Glossy Tahan Lama",cat:"Skincare",platform:"TikTok Shop",price:41008,sold:3337,rating:4.8,pct:null,kw:"lip cream glossy dazzle me ink vinyl lip lacquer lipstik tahan lama transferproof waterproof lip gloss bibir plump makeup wanita viral",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 (estimasi unit 1 hari), rating 4,8 listing resmi DAZZLE ME Indonesia dicek 30 Des 2026"},
{name:"Madame Gie Always On Lip Comfort Matte Lip Cream",cat:"Skincare",platform:"TikTok Shop",price:30218,sold:3068,rating:4.8,pct:null,kw:"lip cream matte madame gie always on lipstik tahan lama transferproof smudgeproof makeup bibir wanita kosmetik murah viral",src:"MercuryRank TikTok Shop ID harian 31 Des 2026 (estimasi unit 1 hari), rating 4,8 listing Tokopedia/TikTok dicek 30 Des 2026"},
{name:"HANASUI Next Level Hydraglaze Lip Stain PDRN Glossy",cat:"Skincare",platform:"TikTok Shop",price:49013,sold:6131,rating:4.8,pct:null,kw:"lip stain hanasui hydraglaze liptint lip gloss glossy tahan lama pdrn lip serum bibir gelap makeup wanita viral",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 8 (estimasi 6.131 unit 1 hari), rating 4,8 listing resmi Hanasui dicek 30 Des 2026"},
{name:"Glad2Glow Centella Water Gel Moisturizer Madeca Cream Cica",cat:"Skincare",platform:"Shopee",price:58900,sold:667000,rating:4.9,pct:null,kw:"moisturizer gel pelembab wajah glad2glow centella cica madeca cream jerawat minyak skin barrier krim wajah skincare official",src:"CekDeal, katalog Shopee dicek 30 Des 2026"},
{name:"Glad2Glow Peach Retinol Moisturizer Pelembab Anti Aging",cat:"Skincare",platform:"Shopee",price:48900,sold:618000,rating:4.9,pct:null,kw:"retinol moisturizer pelembab wajah glad2glow peach anti aging flek hitam kerutan cerah glowing krim malam skincare official",src:"CekDeal, katalog Shopee dicek 30 Des 2026"},
{name:"Emina Bright Stuff Acne Prone Skincare Set",cat:"Skincare",platform:"Shopee",price:30800,sold:1300000,rating:4.9,pct:null,kw:"paket skincare emina bright stuff acne prone jerawat kulit berminyak remaja wajah cerah glowing perawatan kulit wanita official",src:"CekDeal, katalog Shopee dicek 30 Des 2026, Belia Cosmetic"},
{name:"BIOAQUA Sheet Mask Paket Brightening Moisturizing Masker Wajah",cat:"Skincare",platform:"Shopee",price:18900,sold:717000,rating:4.9,pct:null,kw:"sheet mask masker wajah bioaqua brightening moisturizing hydrating glowing anti aging paket skincare perawatan kulit wanita",src:"CekDeal, katalog Shopee dicek 30 Des 2026"},
{name:"LOZTOYS DIY Bricks Mini Toys Nano Block Kartun Mainan Balok Susun",cat:"Mainan",platform:"Shopee",price:6646,sold:496000,rating:4.9,pct:null,kw:"mainan balok susun nano block bricks mini diy kartun anak edukasi puzzle building block loztoys official",src:"CekDeal, katalog Shopee dicek 30 Des 2026, LOZ TOYS Official Store"},
{name:"Anchor Unsalted Butter MPASI Bayi Lemak Tambahan",cat:"Makanan",platform:"Shopee",price:32000,sold:10000,rating:4.9,pct:null,kw:"butter mentega anchor unsalted mpasi bayi lemak tambahan bahan masakan kue baking makanan anak",src:"vanJogja, katalog Shopee dibaca 23 Des 2026"},
{name:"Glad2Glow 377 Spotless Bright Body Serum Pencerah Kulit",cat:"Skincare",platform:"TikTok Shop",price:42790,sold:5762,rating:4.9,pct:null,kw:"body serum pencerah kulit badan glad2glow 377 spotless niacinamide alpha arbutin handbody lotion bintik hitam glowing perawatan tubuh wanita",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 10 (estimasi 5.762 unit 1 hari), rating 4,9 listing glad2glow.indo dicek 30 Des 2026"},
{name:"Makarizo Hair Energy Easy Colourz 26 mL Light Brown Cat Rambut",cat:"Skincare",platform:"TikTok Shop",price:12714,sold:4520,rating:4.8,pct:null,kw:"cat rambut pewarna rambut makarizo hair energy easy colourz light brown coklat muda semir rambut hair color perawatan rambut wanita pria",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 (estimasi unit 1 hari), rating 4,8 listing Tokopedia dicek 30 Des 2026"},
{name:"OMG OH MY GLAM Mattelast Lip Cream 2.9 g Matte Tahan Lama",cat:"Skincare",platform:"TikTok Shop",price:32793,sold:4360,rating:4.9,pct:null,kw:"lip cream matte omg oh my glam mattelast lipstik tahan lama ringan warna intense makeup bibir wanita lip gloss",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 21 (estimasi 4.360 unit 1 hari), rating 4,9 OMG Store Tokopedia dicek 30 Des 2026"},
{name:"IMPLORA Caffe Matte Lip Cream BlurMatte Aroma Kopi Transferproof",cat:"Skincare",platform:"TikTok Shop",price:23426,sold:4361,rating:4.91,pct:null,kw:"lip cream matte implora caffe aroma kopi lipstik transferproof blurmatte ringan pigmented uv shield tahan lama makeup bibir wanita viral ombre",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 20 (estimasi 4.361 unit 1 hari), rating 4,91 listing Shopee Implora Official 21.302 penilaian dicek 2 Jan 2027"},
{name:"Nuface Calendula Essential Moisture Boost Moisturizer Pelembab Wajah",cat:"Skincare",platform:"TikTok Shop",price:31018,sold:4080,rating:4.8,pct:null,kw:"moisturizer pelembab wajah nuface calendula hyaluronic acid ceramide skin barrier kulit kering kusam glowing skincare wanita",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 (estimasi unit 1 hari), harga dan rating 4,8 listing Tokopedia dicek 30 Des 2026"},
{name:"Fun Mee Bulumata Palsu Tanpa Lem Langsung Tempel Eyelash Extension Natural",cat:"Skincare",platform:"TikTok Shop",price:43660,sold:5814,rating:4.9,pct:null,kw:"bulu mata palsu tanpa lem langsung tempel fun mee eyelash extension cluster natural lentik makeup mata wanita pemula reusable waterproof pinset",src:"MercuryRank TikTok Shop ID harian 29 Des 2026 peringkat 14 (estimasi unit 1 hari), rating 4,9 listing FunMee Beauty Tokopedia dicek 31 Des 2026"},
{name:"Glad2Glow Retinol Renewal Pearl Moisturizer Pelembap Wajah Retinol Niacinamide",cat:"Skincare",platform:"TikTok Shop",price:64236,sold:3228,rating:4.9,pct:null,kw:"retinol moisturizer pelembab wajah glad2glow renewal pearl niacinamide anti aging bekas jerawat kulit kusam glowing skincare malam wanita",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 44 (estimasi 3.228 unit 1 hari), rating 4,9 dan terjual 10rb+ listing Tokopedia dicek 31 Des 2026"},
{name:"Melia Dress Baju Gamis Daily Bahan Sabrina Anti UV",cat:"Fashion",platform:"Shopee",price:135000,sold:29471,rating:4.86,pct:null,kw:"gamis dress daily sabrina anti uv pakaian muslim wanita polos jumbo busui kondangan ootd fashion melia",src:"KawalData 28 Des 2026-3 Jan 2027, Shopee 29.471 penilaian"},
{name:"Batik Usman Gamis Kekinian Terbaru 2026 Rayon Premium Twill",cat:"Fashion",platform:"Shopee",price:111551,sold:32780,rating:4.8,pct:null,kw:"gamis batik usman rayon premium twill baju wanita muslim kekinian viral syari jumbo fashion pekalongan",src:"KawalData 28 Des 2026-3 Jan 2027, Shopee 32.780 penilaian"},
{name:"NEYLA Long Tunik Rayon Twill Premium Zalfa Outfit",cat:"Fashion",platform:"Shopee",price:99122,sold:32394,rating:4.87,pct:null,kw:"tunik panjang rayon twill premium atasan wanita muslim polos lengan panjang kancing kerja kuliah fashion neyla zalfa",src:"KawalData 14-20 Des 2026, Shopee 32.394 penilaian"},
{name:"Zwitsal Essential Baby Gift Set Hampers Bayi",cat:"Bayi",platform:"Shopee",price:138200,sold:122852,rating:4.84,pct:null,kw:"hampers bayi gift set zwitsal kado lahiran newborn paket perlengkapan bayi sabun sampo lotion minyak telon",src:"KawalData 28 Des 2026-3 Jan 2027, LarisID 7 Des 2026 122.852 ulasan"},
{name:"helluva Tas Hewan Peliharaan Desain Transparan",cat:"Rumah Tangga",platform:"Shopee",price:116399,sold:2000,rating:4.87,pct:null,kw:"tas kucing anjing hewan peliharaan transparan astronot ransel anabul waterproof pet carrier travelling helluva",src:"KawalData Shopee 14-20 Des 2026, terjual 2rb+ Tokopedia/TikTok Shop Des 2026"},
{name:"JAIN Hijab Instan Talita Two Tone Tali Bandana Rayon",cat:"Fashion",platform:"TikTok Shop",price:27796,sold:81000,rating:4.8,pct:10,kw:"hijab instan jilbab bergo tali bandana rayon viscose two tone slip on kerudung muslim wanita adem jain talita",src:"TokConnect 30 hari s.d. 23 Des 2026, rating 4.8 listing Tokopedia/TikTok Shop"},
 {name:"GENTLY Baby Calming Baby Cream 50 g",cat:"Bayi",platform:"Shopee",price:45600,sold:1021,rating:4.91,pct:null,kw:"krim bayi calming baby cream gently penghangat perut kolik kembung tidur nyenyak skincare bayi newborn lotion pijat bayi",src:"KawalData Shopee 28 Des 2026-3 Jan 2027 harga+rating, listing Shopee 1.021 ulasan dicek 1 Jan 2027"},
 {name:"Lulur Malas Lazy Intense Scrub With AHA Daviena",cat:"Skincare",platform:"TikTok Shop",price:145720,sold:22000,rating:4.9,pct:5,kw:"lulur malas scrub badan aha daviena lazy intense scrub eksfoliasi kulit cerah glowing body scrub viral perawatan badan",src:"TokConnect 23-29 Des 2026 (estimasi 22 rb unit 7 hari, +270%), rating 4,9 listing Tokopedia 10 rb+ terjual dicek 1 Jan 2027"},
 {name:"Naykila Set Rayon Blouse Leher Kerut Kulot Lebar",cat:"Fashion",platform:"TikTok Shop",price:145699,sold:3100,rating:4.8,pct:6,kw:"naykila set rayon one set wanita blouse leher kerut kulot lebar gombrong setelan rayon motif adem kekinian fashion muslim",src:"TokConnect 23-29 Des 2026 (estimasi unit 7 hari), rating 4,8 listing Shopee dicek 1 Jan 2027"},
 {name:"MAYBELLINE Superstay Matte Ink Lip Cream Matte Transferproof Tahan 16 Jam",cat:"Skincare",platform:"TikTok Shop",price:90354,sold:3592,rating:4.9,pct:null,kw:"lip cream matte maybelline superstay matte ink lipstik tahan lama transferproof waterproof lip gloss bibir makeup wanita viral",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 37 (estimasi 3.592 unit 1 hari), rating 4,9 listing Shopee official dicek 1 Jan 2027"},
 {name:"Moicare Brightening Underarm Pencerah Ketiak",cat:"Skincare",platform:"TikTok Shop",price:37213,sold:105000,rating:4.84,pct:14,kw:"krim pencerah ketiak lipatan selangkangan leher underarm brightening cream niacinamide collagen pemutih ketiak moicare perawatan tubuh",src:"TokConnect 30 hari s.d. 29 Des 2026 (estimasi 105 rb unit, komisi 14%), rating 4,84 listing Shopee Moicare Official dicek 2 Jan 2027"},
 {name:"becoming B5 Sheet Mask 25ml with Panthenol",cat:"Skincare",platform:"TikTok Shop",price:56172,sold:35000,rating:4.9,pct:2,kw:"sheet mask masker wajah becoming b5 panthenol hydrating brightening melembapkan mencerahkan skin barrier facial mask viral",src:"TokConnect 30 hari s.d. 29 Des 2026 (estimasi 35 rb unit, komisi 2%), rating 4,9 listing Tokopedia/TikTok Shop dicek 2 Jan 2027"},
 {name:"Teh Rimpang Detoplus Teh Kunyit Jahe Lengkuas Sereh",cat:"Kesehatan",platform:"TikTok Shop",price:26442,sold:3405,rating:4.8,pct:null,kw:"teh rimpang detoplus teh herbal kunyit jahe lengkuas sereh teh celup rempah minuman sehat bpom halal",src:"MercuryRank TikTok Shop ID harian 1 Jan 2027 peringkat 42 (estimasi 3.405 unit 1 hari), rating 4,8 listing Tokopedia/TikTok Shop 1jt+ terjual dicek 2 Jan 2027"},
 {name:"Bakso MR.K Isi 10 Bakso Urat Jumbo",cat:"Makanan",platform:"TikTok Shop",price:29687,sold:3100,rating:4.9,pct:5,kw:"bakso urat jumbo mr.k bakso sapi ayam frozen food halal isi 10 butir makanan beku bakso premium",src:"TokConnect produk baru 30 hari s.d. 29 Des 2026 (estimasi 3,1 rb unit, komisi 5%), rating 4,9 listing Shopee Bakso Daging Mr.K isi 10 dicek 2 Jan 2027"},
];
const CAT_COLOR = {Skincare:"#e84393",Bayi:"#f59e0b",Fashion:"#7c4dff",Dapur:"#e67e22",Gadget:"#0e7c86",Otomotif:"#334155",Makanan:"#d97706","Rumah Tangga":"#0891b2",Kesehatan:"#16a34a",Mainan:"#db2777"};
const TIKTOK_RANGE = {Skincare:[6,14],Bayi:[6,14],Dapur:[6,14],Fashion:[6,13],Gadget:[1,14],Otomotif:[1,14],Makanan:[1,14],"Rumah Tangga":[5,14],Kesehatan:[5,20],Mainan:[5,14]};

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
    renderProducts(); renderManual(); renderHistory(); renderStoryHistory(); calc();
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
const CATS = ["Semua","Skincare","Fashion","Makanan","Bayi","Dapur","Gadget","Rumah Tangga","Kesehatan","Mainan","Otomotif"];
let activeCat = "Semua";
$("cats").innerHTML = CATS.map(c=>`<button class="chip${c==="Semua"?" on":""}" data-cat="${c}">${c}</button>`).join("");
$("cats").onclick = e => {
  const b = e.target.closest("[data-cat]"); if(!b) return;
  activeCat = b.dataset.cat;
  document.querySelectorAll("#cats .chip").forEach(x=>x.classList.toggle("on", x===b));
  renderProducts();
};
const FASHION="fashion dress kulot jeans jilbab hijab bergo pashmina setelan";
const SYN = {bayi:"popok bayi",pampers:"popok",popok:"popok bayi",anak:"popok bayi mainan",mainan:"mainan anak bayi",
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
  motor:"motor helm holder cover lampu",helm:"helm motor",otomotif:"motor helm holder pancing",
  makanan:"makanan snack keripik sambel kopi",snack:"snack makanan keripik coklat biskuit",cemilan:"snack makanan keripik",
  kopi:"kopi makanan minuman",sambel:"sambel makanan",keripik:"keripik snack makanan",coklat:"coklat snack makanan",
  rumah:"rumah tangga rak dapur",tangga:"rumah tangga",kesehatan:"kesehatan suplemen vitamin susu",
  suplemen:"suplemen kesehatan vitamin",vitamin:"vitamin kesehatan suplemen",susu:"susu kesehatan bayi makanan",
  parfum:"parfum skincare wangi",makeup:"makeup skincare lipstik bedak",lipstik:"lipstik makeup skincare"};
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
  list = list.filter(p => p.kom.rp >= 500 && p.rating >= 4.8); // anti komisi receh + rating minimal 4,8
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
    <div class="avatar" style="background:linear-gradient(135deg,${c},${c}bb)">${{Bayi:"🍼",Dapur:"🍳",Skincare:"✨",Fashion:"👗",Gadget:"🎧",Otomotif:"🛵",Makanan:"🍿","Rumah Tangga":"🏠",Kesehatan:"💊",Mainan:"🧸"}[p.cat]||"🛍️"}</div>
    <div class="meta">${esc(p.cat)} · ${esc(p.platform)}</div>
    <div class="pname">${esc(p.name)}</div>
    <div class="kombox">
      <div class="komisi">${rp(p.kom.rp)}<span class="small"> /penjualan</span></div>
      <div class="small">${esc(p.kom.label)}</div>
    </div>
    <div class="prow"><span>Harga snapshot</span><b>${rp(p.price)}</b></div>
    <div class="prow"><span>Terjual/ulasan</span><b>${p.sold.toLocaleString("id-ID")}${p.rating?` · ★ ${p.rating}`:""}</b></div>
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
  $("prodInfo").textContent = PRODUCTS.length+" produk snapshot ("+shopee+" Shopee, "+(PRODUCTS.length-shopee)+" TikTok Shop), data publik Desember 2026-Januari 2027, yang ditampilkan rating 4,8 ke atas. Ketik kata kunci apa pun, hasil langsung keluar dari data tersimpan.";
  const all = PRODUCTS.map(p=>({...p,kom:commission(p)})).filter(p=>p.kom.rp>=500 && p.rating>=4.8);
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
    $("gCat").value = ["Skincare","Bayi","Dapur","Fashion","Gadget","Otomotif","Makanan","Rumah Tangga","Kesehatan","Mainan"].includes(p.cat) ? p.cat : "Lainnya";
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
  ["produk","generator","video","saya","taktik","kalkulator"].forEach(x =>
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

/* ---------- cerita full part + video all-in-one ---------- */
let currentStory = null;
const STORY_ARC = [
  {label:"Pembuka", beat:"masalah pertama muncul dan langsung bikin penonton penasaran"},
  {label:"Konflik naik", beat:"keadaan makin sulit, pilihan tokoh makin sempit"},
  {label:"Titik balik", beat:"tokoh menemukan petunjuk atau keberanian yang mengubah arah cerita"},
  {label:"Ujian terbesar", beat:"tokoh hampir menyerah, tapi satu keputusan kecil menyelamatkan semuanya"},
  {label:"Klimaks", beat:"kebenaran terbuka dan tokoh membuktikan dirinya"},
  {label:"Penutup", beat:"cerita selesai dengan pelajaran yang nempel di hati penonton"}
];
const GENRE_FLAVOR = {
  "Drama rumah tangga":{setting:"di rumah sederhana yang tiap hari penuh drama kecil",mood:"hangat, dekat, bikin ibu-ibu ikut komentar",visual:"Indonesian family home, warm natural light, emotional close-up, vertical 9:16"},
  "Horor":{setting:"di tempat yang kelihatannya biasa, tapi ada yang tidak beres sejak malam pertama",mood:"pelan, sunyi, bikin merinding tanpa jumpscare murahan",visual:"dark Indonesian house at night, single lamp, slow camera push-in, vertical 9:16"},
  "Komedi":{setting:"di lingkungan yang warganya punya tingkah di luar dugaan",mood:"ringan, receh tapi rapi, punchline di tiap part",visual:"bright Indonesian neighborhood, expressive funny faces, fast cuts, vertical 9:16"},
  "Motivasi perjuangan":{setting:"dari titik paling bawah, saat semua orang meremehkan",mood:"jujur, tidak lebay, bikin penonton ikut semangat",visual:"Indonesian small business owner working hard, golden hour, vertical 9:16"},
  "Romantis":{setting:"dari pertemuan kecil yang awalnya cuma kebetulan",mood:"manis, pelan, bikin senyum-senyum sendiri",visual:"soft romantic Indonesian street cafe, warm bokeh, vertical 9:16"},
  "Misteri":{setting:"dengan satu kejadian aneh yang tidak bisa dijelaskan siapa pun",mood:"penuh petunjuk kecil, penonton diajak menebak",visual:"moody Indonesian alley, clues in close-up, suspenseful lighting, vertical 9:16"},
  "Keluarga":{setting:"di tengah keluarga yang lagi belajar saling memahami",mood:"hangat, aman ditonton bareng anak dan orang tua",visual:"happy Indonesian family at home, bright daylight, vertical 9:16"},
  "Jualan storytelling":{setting:"dari masalah harian yang dialami banyak orang",mood:"cerita dulu, produk masuk alami, tidak hard selling",visual:"real daily life problem then product in use, natural light, vertical 9:16"}
};
function storyPartText(story, part){
  return `PART ${part.n}/${story.parts.length} — ${part.title}\nHook: ${part.hook}\n\n` +
    part.seg.map(s=>`[${s[0]}-${s[1]} dtk] ${s[2]}\n  Prompt visual: ${s[3]}`).join("\n") +
    `\n\n${part.n < story.parts.length ? "Cliffhanger: "+part.cliff : "Ending: "+part.cliff}` +
    `\n\nCaption: ${part.caption}\n${part.tags.join(" ")}`;
}
function generateStory(p){
  const seedStr = p.email+"|"+p.title+"|"+p.genre+"|"+Date.now()+"|"+Math.random();
  let seed = 0; for(const ch of seedStr) seed = (seed*31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(seed);
  const fl = GENRE_FLAVOR[p.genre] || GENRE_FLAVOR["Drama rumah tangga"];
  const names = ["Rina","Budi","Sari","Andi","Dewi","Rudi","Maya","Joko"];
  const hero = pick(r, names);
  const d = p.dur;
  const parts = [];
  for(let i=0;i<p.count;i++){
    const arc = p.count===1 ? STORY_ARC[5]
      : i===0 ? STORY_ARC[0]
      : i===p.count-1 ? STORY_ARC[5]
      : i===p.count-2 ? STORY_ARC[4]
      : STORY_ARC[1 + (i % 3)];
    const last = i===p.count-1;
    const productLine = p.product && i>0 && i<p.count-1
      ? ` Di tengah jalan, ${hero} terbantu ${p.product}, dipakai apa adanya tanpa drama iklan.` : "";
    const hook = i===0
      ? `${p.title}. Ini bukan cerita biasa, tonton sampai part terakhir.`
      : last ? `Part terakhir. Akhir cerita ${p.title} akhirnya kebuka.`
      : `Part ${i+1}. Kemarin berhenti di bagian paling nyesek, lanjutannya lebih gila.`;
    const seg = [
      [0, Math.max(3,Math.round(d*0.12)), hook, fl.visual+", big hook text on screen, character looks at camera"],
      [Math.max(3,Math.round(d*0.12)), Math.round(d*0.45),
        `Cerita ini ${fl.setting}. Di part ini, ${arc.beat}. ${hero} harus memilih, dan pilihannya tidak gampang.${productLine}`,
        fl.visual+", medium shot, show the daily problem clearly"],
      [Math.round(d*0.45), Math.round(d*0.8),
        last ? `Satu per satu masalahnya selesai. ${hero} membuktikan omongan orang bukan penentu hidupnya.`
             : `Baru mau lega, muncul masalah baru yang lebih besar. ${hero} diam sebentar, lalu ambil keputusan yang tidak diduga siapa pun.`,
        fl.visual+", close-up emotion, detail shot, slow zoom"],
      [Math.round(d*0.8), d,
        last ? `Tamat. Pelajarannya sederhana: jangan berhenti di part paling sulit dalam hidupmu. Follow buat cerita berikutnya.`
             : `Dan tepat saat itu, sesuatu terjadi yang mengubah semuanya. Lanjut part ${i+2}, jangan sampai ketinggalan.`,
        fl.visual+", cliffhanger freeze frame, text: "+(last?"TAMAT":"LANJUT PART "+(i+2))]
    ];
    const tags = ["#cerita","#part"+(i+1),"#"+p.genre.toLowerCase().replace(/[^a-z0-9]+/g,""),"#fyp","#storytelling"];
    parts.push({n:i+1, title:arc.label, hook, seg,
      cliff: last ? "cerita selesai tuntas, penonton diajak follow untuk cerita baru."
                  : `penonton dibuat menunggu part ${i+2} dengan satu pertanyaan belum terjawab.`,
      caption:`${p.title} — Part ${i+1}/${p.count}${last?" (TAMAT)":""}. ${last?"Akhirnya selesai, terima kasih sudah mengikuti sampai akhir.":"Lanjut part berikutnya ya, jangan lupa follow biar tidak ketinggalan."}`,
      tags});
  }
  return {title:p.title, genre:p.genre, platform:p.platform, dur:d, parts, at:Date.now()};
}
function renderStory(story){
  currentStory = story;
  const allText = story.title+"\n"+story.genre+" · "+story.parts.length+" part · "+story.platform+"\n\n"+
    story.parts.map(part=>storyPartText(story,part)).join("\n\n---\n\n");
  $("storyOut").innerHTML =
    `<p class="small" style="margin-top:12px">✅ ${story.parts.length} part jadi semua sampai tamat, khusus buat kamu. Salin per part atau download semuanya.</p>
     <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
       <button class="btn small teal" id="btnCopyAllStory">Salin semua part</button>
       <button class="btn small ghost" id="btnDownloadStory">⬇️ Download .txt semua part</button>
     </div>` +
    story.parts.map((part,i)=>`<details ${i===0?"open":""}><summary>Part ${part.n}/${story.parts.length} — ${esc(part.title)}</summary>
      <pre>${esc(storyPartText(story,part))}</pre>
      <button class="btn small ghost" data-copypart="${i}">Salin part ${part.n}</button></details>`).join("");
  $("btnCopyAllStory").onclick = () => navigator.clipboard.writeText(allText);
  $("btnDownloadStory").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([allText],{type:"text/plain"}));
    a.download = story.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,50)+"-full-part.txt";
    a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
  };
  $("storyOut").querySelectorAll("[data-copypart]").forEach(b =>
    b.onclick = () => navigator.clipboard.writeText(storyPartText(story, story.parts[Number(b.dataset.copypart)])));
  $("vPart").innerHTML = story.parts.map((part,i)=>
    `<option value="${i}">Part ${part.n}/${story.parts.length} — ${esc(part.title)}</option>`).join("");
  syncCaption();
}
function syncCaption(){
  if(!currentStory) return;
  const part = currentStory.parts[Number($("vPart").value)||0];
  if(part) $("vCaption").value = part.caption+"\n"+part.tags.join(" ");
}
$("vPart").onchange = syncCaption;
$("btnCopyCaption").onclick = () => navigator.clipboard.writeText($("vCaption").value);
$("btnStory").onclick = () => {
  const title = $("sTitle").value.trim();
  if(!title) return $("storyErr").textContent = "Isi judul / tema cerita dulu ya.";
  $("storyErr").textContent = "";
  const u = me();
  const story = generateStory({title, genre:$("sGenre").value, count:Number($("sParts").value),
    dur:Number($("sDur").value), platform:$("sPlat").value,
    product:$("sProduct").value.trim(), email:u ? u.email : ""});
  renderStory(story);
  if(u && session){
    const users2 = users();
    users2[session.email].stories = [{title:story.title, genre:story.genre,
      count:story.parts.length, at:story.at, story},
      ...(users2[session.email].stories||[])].slice(0,10);
    saveUsers(users2); renderStoryHistory();
  }
};
function renderStoryHistory(){
  const u = me(); if(!u || !$("storyHistory")) return;
  $("storyHistory").innerHTML = (u.stories||[]).map((h,i)=>`<div class="card" style="margin-bottom:10px">
    <div class="meta">${esc(h.genre.toUpperCase())} · ${h.count} PART · ${new Date(h.at).toLocaleString("id-ID")}</div>
    <div class="pname">${esc(h.title)}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn small" data-openstory="${i}">Buka lagi</button>
      <button class="btn small ghost" data-delstory="${i}">Hapus</button>
    </div></div>`).join("") || '<p class="small">Belum ada cerita. Generate pertamamu di atas.</p>';
}
$("storyHistory").onclick = e => {
  const open = e.target.closest("[data-openstory]"), del = e.target.closest("[data-delstory]");
  const u = users(); if(!session) return;
  if(open){ renderStory(u[session.email].stories[Number(open.dataset.openstory)].story);
    window.scrollTo({top:$("tab-video").offsetTop, behavior:"smooth"}); }
  if(del){ u[session.email].stories.splice(Number(del.dataset.delstory),1);
    saveUsers(u); renderStoryHistory(); }
};
/* render video 9:16 langsung di browser */
function wrapText(ctx, text, maxWidth){
  const words = String(text).split(/\s+/), lines = []; let line = "";
  for(const w of words){
    const test = line ? line+" "+w : w;
    if(ctx.measureText(test).width > maxWidth && line){ lines.push(line); line = w; }
    else line = test;
  }
  if(line) lines.push(line);
  return lines.slice(0,9);
}
$("btnRender").onclick = async () => {
  if(!currentStory) return $("renderProg").textContent = "Generate cerita dulu di atas ya.";
  if(typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream)
    return $("renderProg").textContent = "Browser ini belum mendukung render video. Coba Chrome di HP/PC, atau pakai prompt visual per part di generator AI favoritmu.";
  const part = currentStory.parts[Number($("vPart").value)||0];
  const btn = $("btnRender"); btn.disabled = true;
  const canvas = document.createElement("canvas"); canvas.width = 720; canvas.height = 1280;
  const ctx = canvas.getContext("2d");
  const stream = canvas.captureStream(30);
  const mime = ["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"]
    .find(m => MediaRecorder.isTypeSupported(m)) || "";
  const rec = new MediaRecorder(stream, mime ? {mimeType:mime, videoBitsPerSecond:5000000} : undefined);
  const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(res => rec.onstop = res);
  const scenes = part.seg.map(s => s[2]);
  const perScene = 3500, total = scenes.length * perScene;
  const palettes = [["#241612","#ee4d2d"],["#102a43","#0e7c86"],["#2d1b4e","#e84393"],["#123524","#f7b731"]];
  rec.start(200);
  const t0 = performance.now();
  await new Promise(resolve => {
    const draw = now => {
      const t = now - t0, idx = Math.min(scenes.length-1, Math.floor(t/perScene));
      const pal = palettes[idx % palettes.length];
      const grad = ctx.createLinearGradient(0,0,0,1280);
      grad.addColorStop(0,pal[0]); grad.addColorStop(1,pal[1]);
      ctx.fillStyle = grad; ctx.fillRect(0,0,720,1280);
      ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.textAlign = "center";
      ctx.font = "800 34px system-ui, sans-serif";
      wrapText(ctx, currentStory.title, 620).slice(0,3)
        .forEach((ln,i)=>ctx.fillText(ln, 360, 130+i*42));
      ctx.font = "800 30px system-ui, sans-serif"; ctx.fillStyle = "#ffd93d";
      ctx.fillText("PART "+part.n+" / "+currentStory.parts.length, 360, 300);
      /* presenter animasi gaya UGC: wajah ngomong, mulut gerak, tangan melambai */
      const bob = Math.sin(t/280)*8, mouth = 10 + Math.abs(Math.sin(t/130))*22;
      ctx.save(); ctx.translate(360, 560+bob);
      ctx.fillStyle = "#0e7c86"; ctx.beginPath(); ctx.ellipse(0,190,150,120,0,0,7); ctx.fill();
      ctx.strokeStyle = "#f2c29b"; ctx.lineWidth = 34; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(120,150); ctx.lineTo(215,40+Math.sin(t/200)*28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-120,150); ctx.lineTo(-190,235); ctx.stroke();
      ctx.fillStyle = "#f2c29b"; ctx.beginPath(); ctx.arc(0,0,118,0,7); ctx.fill();
      ctx.fillStyle = "#241612"; ctx.beginPath(); ctx.arc(0,-62,120,Math.PI,0); ctx.fill();
      ctx.fillRect(-120,-78,240,34);
      const blink = (t % 2600) > 2450;
      ctx.fillStyle = "#241612";
      if(blink){ ctx.fillRect(-62,-12,38,6); ctx.fillRect(26,-12,38,6); }
      else { ctx.beginPath(); ctx.arc(-44,-10,11,0,7); ctx.arc(44,-10,11,0,7); ctx.fill(); }
      ctx.fillStyle = "#8a3324"; ctx.beginPath(); ctx.ellipse(0,52,34,mouth,0,0,7); ctx.fill();
      ctx.fillStyle = "rgba(232,67,147,.45)";
      ctx.beginPath(); ctx.arc(-76,34,20,0,7); ctx.arc(76,34,20,0,7); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,.55)";
      ctx.beginPath(); ctx.roundRect(36,880,648,270,28); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.font = "700 40px system-ui, sans-serif";
      const lines = wrapText(ctx, scenes[idx], 580);
      lines.slice(0,4).forEach((ln,i)=>ctx.fillText(ln, 360, 950+i*54));
      ctx.font = "600 26px system-ui, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.fillText("Aiskill Affiliate Studio", 360, 1210);
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(40,1240,640,10);
      ctx.fillStyle = "#ffd93d"; ctx.fillRect(40,1240,640*Math.min(1,t/total),10);
      $("renderProg").textContent = "Merender part "+part.n+"... "+Math.min(100,Math.round(t/total*100))+"%";
      if(t < total) requestAnimationFrame(draw); else resolve();
    };
    requestAnimationFrame(draw);
  });
  rec.stop(); await done;
  const blob = new Blob(chunks, {type:"video/webm"});
  const url = URL.createObjectURL(blob);
  const vid = $("videoPreview"); vid.src = url; vid.classList.remove("hidden");
  const dl = $("btnDownloadVideo");
  dl.href = url; dl.classList.remove("hidden");
  dl.download = "aiskill-"+currentStory.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40)+"-part"+part.n+".webm";
  $("renderProg").textContent = "✅ Video part "+part.n+" jadi. Download lalu posting dari akun kamu sendiri, captionnya sudah siap di bawah.";
  btn.disabled = false;
};

/* rekam UGC wajah sendiri langsung dari web */
let camStream = null, camRecorder = null, camRecording = false;
$("btnCam").onclick = async () => {
  try{
    camStream = await navigator.mediaDevices.getUserMedia({
      video:{facingMode:"user", width:{ideal:720}, height:{ideal:1280}}, audio:true});
    const v = $("camPreview"); v.srcObject = camStream; v.classList.remove("hidden");
    $("btnRecCam").classList.remove("hidden");
    $("camProg").textContent = "Kamera nyala. Pilih part, lalu mulai rekam sambil baca teleprompter.";
    if(currentStory){
      const part = currentStory.parts[Number($("vPart").value)||0];
      const tp = $("teleprompter"); tp.classList.remove("hidden");
      tp.textContent = part.seg.map(s=>s[2]).join("\n\n");
    }
  }catch(e){
    $("camProg").textContent = "Kamera/mic tidak bisa diakses. Izinkan akses kamera di browser, lalu coba lagi.";
  }
};
$("btnRecCam").onclick = async () => {
  if(camRecording && camRecorder){ camRecorder.stop(); return; }
  if(!currentStory) return $("camProg").textContent = "Generate cerita dulu di atas ya.";
  if(!camStream) return $("camProg").textContent = "Nyalakan kamera dulu ya.";
  const part = currentStory.parts[Number($("vPart").value)||0];
  const canvas = document.createElement("canvas"); canvas.width = 720; canvas.height = 1280;
  const ctx = canvas.getContext("2d");
  const out = canvas.captureStream(30);
  camStream.getAudioTracks().forEach(tr => out.addTrack(tr));
  const mime = ["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"]
    .find(m => MediaRecorder.isTypeSupported(m)) || "";
  camRecorder = new MediaRecorder(out, mime ? {mimeType:mime, videoBitsPerSecond:6000000} : undefined);
  const chunks = []; camRecorder.ondataavailable = e => e.data.size && chunks.push(e.data);
  const scenes = part.seg.map(s=>s[2]);
  const perScene = Math.min(8000, Math.max(4000, currentStory.dur*1000/scenes.length));
  const total = scenes.length*perScene;
  let t0 = performance.now(), raf = 0;
  const draw = now => {
    if(!camRecording) return;
    const t = now-t0, idx = Math.min(scenes.length-1, Math.floor(t/perScene));
    const v = $("camPreview"), vw = v.videoWidth||720, vh = v.videoHeight||1280;
    const scale = Math.max(720/vw, 1280/vh), dw = vw*scale, dh = vh*scale;
    ctx.save(); ctx.translate(720,0); ctx.scale(-1,1);
    ctx.drawImage(v, (720-dw)/2, (1280-dh)/2, dw, dh); ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(0,0,720,150);
    ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 34px system-ui, sans-serif";
    wrapText(ctx, currentStory.title, 640).slice(0,2).forEach((ln,i)=>ctx.fillText(ln,360,58+i*42));
    ctx.fillStyle = "#ffd93d"; ctx.font = "800 28px system-ui, sans-serif";
    ctx.fillText("PART "+part.n+" / "+currentStory.parts.length, 360, 140);
    ctx.fillStyle = "rgba(0,0,0,.62)";
    ctx.beginPath(); ctx.roundRect(30,930,660,250,26); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 40px system-ui, sans-serif";
    wrapText(ctx, scenes[idx], 590).slice(0,4).forEach((ln,i)=>ctx.fillText(ln,360,1000+i*54));
    ctx.fillStyle = "#ff3b30"; ctx.beginPath(); ctx.arc(52,190,14,0,7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 26px system-ui, sans-serif"; ctx.textAlign = "left";
    ctx.fillText("REC "+Math.floor(t/1000)+" dtk", 78, 200); ctx.textAlign = "center";
    $("teleprompter").textContent = scenes[idx];
    $("camProg").textContent = "Merekam UGC part "+part.n+"... baca teks yang tampil, otomatis berhenti di akhir part.";
    if(t >= total){ camRecorder.stop(); return; }
    raf = requestAnimationFrame(draw);
  };
  camRecorder.onstop = () => {
    camRecording = false; cancelAnimationFrame(raf);
    $("btnRecCam").textContent = "⏺️ Mulai rekam UGC part ini";
    const blob = new Blob(chunks, {type:"video/webm"});
    const url = URL.createObjectURL(blob);
    const vid = $("videoPreview"); vid.src = url; vid.classList.remove("hidden");
    const dl = $("btnDownloadVideo"); dl.href = url; dl.classList.remove("hidden");
    dl.download = "aiskill-ugc-"+currentStory.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40)+"-part"+part.n+".webm";
    $("camProg").textContent = "✅ Video UGC part "+part.n+" jadi. Preview + download di bawah, posting dari akun kamu sendiri.";
  };
  camRecording = true; t0 = performance.now();
  $("btnRecCam").textContent = "⏹️ Stop rekam";
  camRecorder.start(200); raf = requestAnimationFrame(draw);
};

/* video UGC AI BYOK fal.ai: key milik member sendiri */
try{ const savedKey = localStorage.getItem("aiskill-fal-key"); if(savedKey) $("falKey").value = savedKey; }catch(e){}
$("vidPlatform").onchange = () => {
  const v = $("vidPlatform").value;
  $("falKeyLabel").textContent = v==="flow" ? "API key (tidak perlu untuk Flow/Kling/CapCut)"
    : v==="replicate" ? "API token Replicate kamu" : "API key fal.ai kamu";
  $("btnFal").textContent = v==="flow" ? "Salin prompt UGC untuk Flow / Kling / CapCut"
    : "Generate video UGC AI part ini";
};
$("vidPlatform").onchange();
$("btnFal").onclick = async () => {
  if(!currentStory) return $("falProg").textContent = "Generate cerita dulu di atas ya.";
  const platform = $("vidPlatform").value;
  const key = $("falKey").value.trim();
  if(platform !== "flow" && !key) return $("falProg").textContent = "Isi API key kamu dulu ya, biayanya dari saldo platform kamu sendiri. Atau pilih Flow/Kling/CapCut kalau mau tanpa key.";
  try{ localStorage.setItem("aiskill-fal-key", key); }catch(e){}
  const part = currentStory.parts[Number($("vPart").value)||0];
  const dialogue = part.seg.map(s=>s[2]).join(" ").slice(0,700);
  const prompt = `Authentic UGC selfie video, ${$("falChar").value}, talking directly to phone camera at home, handheld slight shake, natural Indonesian everyday setting, expressive face, story: "${currentStory.title}", part ${part.n} of ${currentStory.parts.length}. The creator speaks Indonesian naturally with this storyline: ${dialogue} Vertical 9:16, realistic skin, no text overlay, no watermark.`;
  if(platform === "flow"){
    try{ await navigator.clipboard.writeText(prompt); }catch(e){}
    const tp = $("teleprompter"); tp.classList.remove("hidden"); tp.textContent = prompt;
    $("falProg").innerHTML = "✅ Prompt UGC part "+part.n+" sudah disalin. Buka <a href='https://labs.google/fx/tools/flow' target='_blank' rel='noopener'>Google Flow</a> (atau Kling/CapCut kamu), tempel promptnya, generate pakai akun kamu sendiri, download videonya, lalu posting dari akun kamu. Caption part ini sudah siap di bawah.";
    return;
  }
  const btn = $("btnFal"); btn.disabled = true;
  const call = async body => {
    const r = await fetch("/api/video", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({key, provider:platform, ...body})});
    const j = await r.json().catch(()=>({}));
    if(!r.ok) throw new Error(j.error || ("HTTP "+r.status));
    return j;
  };
  try{
    $("falProg").textContent = "Mengirim pakai key kamu...";
    const sub = await call({action:"submit", prompt, duration:$("falDur").value});
    const requestId = sub.request_id;
    if(!requestId) throw new Error("fal.ai tidak memberi request id");
    for(let i=0;i<60;i++){
      await new Promise(r=>setTimeout(r,5000));
      const st = await call({action:"status", requestId});
      $("falProg").textContent = "Video UGC AI lagi dibuat... status "+(st.status||"")+" ("+((i+1)*5)+" dtk)";
      if(st.status === "COMPLETED"){
        const res = await call({action:"result", requestId});
        const url = res.video && res.video.url;
        if(!url) throw new Error("hasil video tidak ada URL-nya");
        const vid = $("videoPreview"); vid.src = url; vid.classList.remove("hidden");
        const dl = $("btnDownloadVideo"); dl.href = url; dl.classList.remove("hidden");
        dl.removeAttribute("download"); dl.target = "_blank"; dl.rel = "noopener";
        $("falProg").textContent = "✅ Video UGC AI part "+part.n+" jadi. Preview di atas, download lalu posting dari akun kamu sendiri.";
        btn.disabled = false; return;
      }
      if(st.status === "FAILED") throw new Error("generate gagal, cek saldo key kamu");
    }
    $("falProg").textContent = "Masih diproses lebih dari 5 menit, coba lagi nanti.";
  }catch(e){
    $("falProg").textContent = "Gagal: "+e.message+". Cek API key dan saldo platform kamu ya.";
  }
  btn.disabled = false;
};

/* ticker + reveal */
$("ticker").innerHTML = ["🔥 Produk viral mingguan","💸 Breakdown komisi","✍️ Naskah unik tiap generate",
  "🚫 Bukan bank konten","🔗 Link affiliate sendiri","🎯 Taktik per platform"]
  .map(t=>`<span class="chip">${t}</span>`).join("");
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {rootMargin:"0px 0px 12% 0px"});
document.querySelectorAll(".rv").forEach(el => io.observe(el));
setTimeout(() => document.querySelectorAll(".rv").forEach(el => el.classList.add("in")), 3000);
render();
