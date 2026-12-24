// Data Jenis Tanaman & Logika Agronomi (Modular)
window.CROPS_DATA = [
  { name: "Padi Sawah",   min: 5.5, max: 6.5, alt: ["rendah", "sedang"] },
  { name: "Cabai Merah",  min: 6.0, max: 6.8, alt: ["rendah", "sedang"] },
  { name: "Jagung",       min: 5.8, max: 7.0, alt: ["rendah", "sedang"] },
  { name: "Tomat",        min: 6.0, max: 6.8, alt: ["sedang", "tinggi"] },
  { name: "Sayuran Daun", min: 6.0, max: 7.0, alt: ["rendah", "sedang", "tinggi"] },
  { name: "Bawang Merah", min: 5.6, max: 6.5, alt: ["rendah", "sedang"] },
  { name: "Kedelai",      min: 6.0, max: 6.8, alt: ["rendah"] },
  { name: "Kelapa Sawit", min: 4.5, max: 6.0, alt: ["rendah"] },
  { name: "Kentang",      min: 5.0, max: 6.5, alt: ["tinggi"] },
  { name: "Kubis",        min: 5.8, max: 6.8, alt: ["tinggi", "sedang"] },
  { name: "Wortel",       min: 5.5, max: 6.8, alt: ["tinggi"] },
  { name: "Kopi",         min: 5.0, max: 6.5, alt: ["sedang", "tinggi"] }
];

window.getCropMatches = function(ph, altitude = "rendah") {
  return window.CROPS_DATA.map(c => {
    const diff = ph < c.min ? c.min - ph : ph > c.max ? ph - c.max : 0;
    let pct = Math.max(40, Math.round(98 - diff * 22));
    if (c.alt && !c.alt.includes(altitude)) {
      pct = Math.max(30, pct - 26);
    }
    return { ...c, pct };
  }).sort((a, b) => b.pct - a.pct).slice(0, 3);
};

window.buildActionPlan = function(ph, areaVal, unitVal, soilType, phase, altitude = "rendah") {
  const areaM2 = unitVal === "tumbak" ? areaVal * 14 : areaVal;
  const soilFactors = { pasir: 0.7, lempung: 1.0, liat: 1.3, gambut: 1.6 };
  const soilFactor = soilFactors[soilType] || 1.0;

  const steps = [];
  if (ph < 6.0) {
    const kgDol = (Math.max(0.1, 6.0 - ph) * 0.2 * soilFactor * areaM2).toFixed(1);
    steps.push(`<div class="bg-rose-50 p-2.5 rounded-xl border border-rose-200"><b>Kapur Dolomit:</b> Tanah asam (${ph.toFixed(1)}). Taburkan ± <b>${kgDol} kg dolomit</b> untuk ${areaM2} m² & diamkan 7–14 hari sebelum memupuk.</div>`);
  } else if (ph > 7.2) {
    steps.push(`<div class="bg-sky-50 p-2.5 rounded-xl border border-sky-200"><b>Kompos Organik:</b> Tanah basa (${ph.toFixed(1)}). Tambahkan kompos matang untuk menetralkan tanah.</div>`);
  } else {
    steps.push(`<div class="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200"><b>pH Ideal (${ph.toFixed(1)}):</b> Lanjutkan pemupukan sesuai fase tanaman.</div>`);
  }

  if (phase === "pratanam") steps.push(`<div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200"><b>Fase Pra-Tanam:</b> Waktu terbaik menabur kapur & pupuk kandang dasar sebelum bibit ditanam.</div>`);
  else if (phase === "vegetatif") steps.push(`<div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200"><b>Fase Vegetatif:</b> Utamakan pupuk tinggi <b>Nitrogen (Urea)</b> untuk akar, batang, dan daun.</div>`);
  else steps.push(`<div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200"><b>Fase Generatif:</b> Kurangi Nitrogen, utamakan <b>Fosfor (P) & Kalium (K)</b> agar buah/bulir berisi.</div>`);

  if (altitude === "tinggi") {
    steps.push(`<div class="bg-indigo-50 p-2.5 rounded-xl border border-indigo-200"><b>Dataran Tinggi (&gt;800 mdpl):</b> Suhu sejuk memperlambat penyerapan Fosfor & penguraian organik. Gunakan kompos matang, pupuk P lebih awal, dan mulsa plastik/jerami.</div>`);
  } else if (altitude === "sedang") {
    steps.push(`<div class="bg-teal-50 p-2.5 rounded-xl border border-teal-200"><b>Dataran Menengah (400–800 mdpl):</b> Iklim seimbang. Jaga drainase saat musim hujan & berikan pemupukan berimbang NPK.</div>`);
  } else {
    steps.push(`<div class="bg-amber-50 p-2.5 rounded-xl border border-amber-200"><b>Dataran Rendah (0–400 mdpl):</b> Suhu hangat & penguapan tinggi. Berikan pupuk secara bertahap (kocor/tabur) dan jaga kelembapan tanah.</div>`);
  }

  return steps;
};
