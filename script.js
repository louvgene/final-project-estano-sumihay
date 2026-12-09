const $ = s => document.querySelector(s);
const day = n => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const addDays = (dateStr, n) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.toISOString().slice(0, 10);
};

const svgToDataUrl = svg => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const itemSvgMarkup = {
  1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f3f1f7"/><rect x="0" y="385" width="800" height="115" fill="#e3dfec"/><rect x="255" y="180" width="185" height="205" rx="24" fill="#ffffff" stroke="#94a3b8" stroke-width="4"/><rect x="280" y="205" width="135" height="105" rx="10" fill="#1e293b"/><text x="347" y="242" text-anchor="middle" font-family="monospace" font-size="22" font-weight="700" fill="#4ade80">120/80</text><text x="347" y="272" text-anchor="middle" font-family="monospace" font-size="16" fill="#38bdf8">PULSE 72</text><text x="347" y="295" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#94a3b8">mmHg • BPM</text><circle cx="310" cy="345" r="14" fill="#164e43"/><circle cx="385" cy="345" r="14" fill="#cbd5e1"/><path d="M440,290 C505,290 505,155 565,155" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round"/><rect x="520" y="135" width="75" height="175" rx="14" fill="#334155" stroke="#1e293b" stroke-width="3"/><line x1="535" y1="150" x2="535" y2="295" stroke="#64748b" stroke-width="3" stroke-dasharray="8 8"/></svg>`,
  2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef4f2"/><rect x="0" y="385" width="800" height="115" fill="#dbe7e2"/><line x1="330" y1="130" x2="355" y2="275" stroke="#334155" stroke-width="12" stroke-linecap="round"/><rect x="322" y="138" width="26" height="115" rx="8" fill="#1e293b"/><line x1="355" y1="275" x2="505" y2="275" stroke="#334155" stroke-width="12" stroke-linecap="round"/><rect x="355" y="262" width="145" height="18" rx="6" fill="#1e293b"/><path d="M345,205 L475,205 L475,235" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/><path d="M505,275 L540,345 L585,345" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="345" cy="295" r="92" fill="none" stroke="#1e293b" stroke-width="12"/><circle cx="345" cy="295" r="76" fill="none" stroke="#94a3b8" stroke-width="4"/><circle cx="345" cy="295" r="14" fill="#334155"/><line x1="345" y1="203" x2="345" y2="387" stroke="#64748b" stroke-width="4"/><line x1="253" y1="295" x2="437" y2="295" stroke="#64748b" stroke-width="4"/><circle cx="535" cy="362" r="26" fill="none" stroke="#1e293b" stroke-width="8"/><circle cx="535" cy="362" r="7" fill="#334155"/></svg>`,
  3: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef4f6"/><rect x="0" y="385" width="800" height="115" fill="#dce7eb"/><rect x="285" y="95" width="90" height="22" rx="11" fill="#334155"/><path d="M300,117 L285,235 L270,395" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M360,117 L375,235 L390,395" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><line x1="292" y1="235" x2="368" y2="235" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/><rect x="262" y="390" width="16" height="14" rx="4" fill="#1e293b"/><rect x="382" y="390" width="16" height="14" rx="4" fill="#1e293b"/><rect x="445" y="105" width="90" height="22" rx="11" fill="#334155"/><path d="M460,127 L445,245 L430,395" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M520,127 L535,245 L550,395" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><line x1="452" y1="245" x2="528" y2="245" stroke="#334155" stroke-width="12" stroke-linecap="round"/><rect x="422" y="390" width="16" height="14" rx="4" fill="#1e293b"/><rect x="542" y="390" width="16" height="14" rx="4" fill="#1e293b"/></svg>`,
  4: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef0f6"/><rect x="0" y="385" width="800" height="115" fill="#dce1ee"/><rect x="305" y="110" width="190" height="280" rx="18" fill="#1e293b" stroke="#0f172a" stroke-width="4"/><circle cx="400" cy="285" r="70" fill="#0f172a" stroke="#475569" stroke-width="5"/><circle cx="400" cy="285" r="24" fill="#334155"/><circle cx="400" cy="172" r="28" fill="#0f172a" stroke="#475569" stroke-width="4"/><path d="M360,110 L360,78 L440,78 L440,110" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/></svg>`,
  5: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f3f1ec"/><rect x="0" y="380" width="800" height="120" fill="#e3dfd5"/><line x1="205" y1="215" x2="165" y2="385" stroke="#64748b" stroke-width="10" stroke-linecap="round"/><line x1="265" y1="215" x2="305" y2="385" stroke="#64748b" stroke-width="10" stroke-linecap="round"/><line x1="535" y1="215" x2="495" y2="385" stroke="#64748b" stroke-width="10" stroke-linecap="round"/><line x1="595" y1="215" x2="635" y2="385" stroke="#64748b" stroke-width="10" stroke-linecap="round"/><line x1="180" y1="315" x2="620" y2="315" stroke="#94a3b8" stroke-width="6"/><polygon points="150,175 650,175 680,210 120,210" fill="#ffffff" stroke="#9ca3af" stroke-width="4" stroke-linejoin="round"/><rect x="120" y="210" width="560" height="14" rx="3" fill="#d1d5db" stroke="#9ca3af" stroke-width="3"/></svg>`,
  6: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f1efe9"/><rect x="0" y="385" width="800" height="115" fill="#e2ded5"/><g transform="translate(310, 125)"><rect x="30" y="0" width="120" height="145" rx="14" fill="#ffffff" stroke="#9ca3af" stroke-width="4"/><line x1="55" y1="22" x2="55" y2="122" stroke="#d1d5db" stroke-width="6" stroke-linecap="round"/><line x1="90" y1="22" x2="90" y2="122" stroke="#d1d5db" stroke-width="6" stroke-linecap="round"/><line x1="125" y1="22" x2="125" y2="122" stroke="#d1d5db" stroke-width="6" stroke-linecap="round"/><rect x="15" y="140" width="150" height="20" rx="6" fill="#ffffff" stroke="#9ca3af" stroke-width="4"/><path d="M15,148 L-10,148 L-10,195" fill="none" stroke="#9ca3af" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,148 L190,148 L190,195" fill="none" stroke="#9ca3af" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><line x1="25" y1="160" x2="5" y2="255" stroke="#9ca3af" stroke-width="11" stroke-linecap="round"/><line x1="155" y1="160" x2="175" y2="255" stroke="#9ca3af" stroke-width="11" stroke-linecap="round"/><line x1="15" y1="215" x2="165" y2="215" stroke="#cbd5e1" stroke-width="7"/></g></svg>`,
  7: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8f1ee"/><stop offset="100%" stop-color="#d5e4df"/></linearGradient></defs><rect width="800" height="500" fill="url(#sky1)"/><rect x="0" y="385" width="800" height="115" fill="#c7d8cf"/><line x1="230" y1="155" x2="230" y2="395" stroke="#475569" stroke-width="8"/><line x1="570" y1="155" x2="570" y2="395" stroke="#475569" stroke-width="8"/><line x1="275" y1="210" x2="275" y2="380" stroke="#64748b" stroke-width="6"/><line x1="525" y1="210" x2="525" y2="380" stroke="#64748b" stroke-width="6"/><polygon points="400,85 185,175 615,175" fill="#164e43"/><polygon points="400,85 275,175 525,175" fill="#1e6859"/><rect x="185" y="175" width="80" height="26" fill="#d97706"/><rect x="265" y="175" width="90" height="26" fill="#ffffff"/><rect x="355" y="175" width="90" height="26" fill="#164e43"/><rect x="445" y="175" width="90" height="26" fill="#ffffff"/><rect x="535" y="175" width="80" height="26" fill="#d97706"/><text x="400" y="193" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#ffffff">EVENT TENT</text></svg>`,
  8: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eff3f6"/><rect x="0" y="385" width="800" height="115" fill="#dde5ec"/><line x1="285" y1="75" x2="225" y2="415" stroke="#64748b" stroke-width="11" stroke-linecap="round"/><line x1="515" y1="75" x2="575" y2="415" stroke="#64748b" stroke-width="11" stroke-linecap="round"/><line x1="277" y1="125" x2="523" y2="125" stroke="#94a3b8" stroke-width="8"/><line x1="268" y1="180" x2="532" y2="180" stroke="#94a3b8" stroke-width="8"/><line x1="258" y1="235" x2="542" y2="235" stroke="#94a3b8" stroke-width="8"/><line x1="248" y1="290" x2="552" y2="290" stroke="#94a3b8" stroke-width="8"/><line x1="238" y1="345" x2="562" y2="345" stroke="#94a3b8" stroke-width="8"/></svg>`,
  9: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f5f1eb"/><rect x="0" y="385" width="800" height="115" fill="#e6dfd3"/><line x1="475" y1="175" x2="285" y2="375" stroke="#92400e" stroke-width="16" stroke-linecap="round"/><g transform="translate(425, 115) rotate(42)"><rect x="0" y="14" width="115" height="32" rx="6" fill="#475569" stroke="#1e293b" stroke-width="3"/><path d="M115,18 Q155,10 150,42 Q132,38 115,38 Z" fill="#64748b" stroke="#1e293b" stroke-width="3"/></g></svg>`,
  10: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef5ee"/><rect x="0" y="385" width="800" height="115" fill="#d4e6d4"/><rect x="235" y="195" width="195" height="110" rx="18" fill="#d97706" stroke="#92400e" stroke-width="4"/><path d="M275,195 L275,155 L415,155 L415,195" fill="none" stroke="#334155" stroke-width="11" stroke-linejoin="round"/><circle cx="475" cy="275" r="68" fill="#cbd5e1" stroke="#475569" stroke-width="5"/><circle cx="475" cy="275" r="18" fill="#64748b"/><path d="M407,275 A68,68 0 0,1 543,275" fill="none" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/></svg>`,
  11: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f1f3f5"/><rect x="0" y="385" width="800" height="115" fill="#dfe4e8"/><g transform="translate(230, 235) rotate(-25)"><rect x="55" y="14" width="220" height="18" rx="9" fill="#64748b"/><circle cx="42" cy="23" r="32" fill="none" stroke="#334155" stroke-width="12"/><rect x="12" y="12" width="26" height="22" fill="#f1f3f5"/><rect x="275" y="4" width="48" height="38" rx="6" fill="#475569" stroke="#1e293b" stroke-width="3"/></g><g transform="translate(525, 225)"><polygon points="0,12 18,0 36,12 36,34 18,46 0,34" fill="#d97706" stroke="#92400e" stroke-width="3"/><rect x="10" y="46" width="16" height="75" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="3"/><line x1="10" y1="62" x2="26" y2="62" stroke="#475569" stroke-width="3"/><line x1="10" y1="78" x2="26" y2="78" stroke="#475569" stroke-width="3"/><line x1="10" y1="94" x2="26" y2="94" stroke="#475569" stroke-width="3"/></g></svg>`,
  12: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f7f2eb"/><rect x="0" y="385" width="800" height="115" fill="#e8dfd2"/><circle cx="400" cy="255" r="120" fill="#ea580c" stroke="#9a3412" stroke-width="4"/><path d="M280,255 Q400,255 520,255" fill="none" stroke="#431407" stroke-width="5"/><path d="M400,135 Q400,255 400,375" fill="none" stroke="#431407" stroke-width="5"/><path d="M315,172 Q390,255 315,338" fill="none" stroke="#431407" stroke-width="5"/><path d="M485,172 Q410,255 485,338" fill="none" stroke="#431407" stroke-width="5"/></svg>`,
  13: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef3f8"/><rect x="0" y="385" width="800" height="115" fill="#dce5ef"/><circle cx="400" cy="255" r="115" fill="#ffffff" stroke="#64748b" stroke-width="4"/><path d="M300,195 Q400,255 375,368" fill="none" stroke="#2563eb" stroke-width="6"/><path d="M500,195 Q400,255 482,340" fill="none" stroke="#eab308" stroke-width="6"/><path d="M318,330 Q400,255 510,262" fill="none" stroke="#1e293b" stroke-width="5"/></svg>`,
  14: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef5f1"/><rect x="0" y="385" width="800" height="115" fill="#d6e6dc"/><line x1="175" y1="125" x2="175" y2="395" stroke="#475569" stroke-width="10" stroke-linecap="round"/><line x1="625" y1="125" x2="625" y2="395" stroke="#475569" stroke-width="10" stroke-linecap="round"/><rect x="175" y="150" width="450" height="135" fill="#ffffff" fill-opacity="0.7" stroke="#64748b" stroke-width="3"/><rect x="175" y="144" width="450" height="14" fill="#ffffff" stroke="#334155" stroke-width="3"/><line x1="175" y1="190" x2="625" y2="190" stroke="#94a3b8" stroke-width="2.5"/><line x1="175" y1="230" x2="625" y2="230" stroke="#94a3b8" stroke-width="2.5"/><line x1="175" y1="270" x2="625" y2="270" stroke="#94a3b8" stroke-width="2.5"/><line x1="250" y1="158" x2="250" y2="285" stroke="#94a3b8" stroke-width="2.5"/><line x1="325" y1="158" x2="325" y2="285" stroke="#94a3b8" stroke-width="2.5"/><line x1="400" y1="158" x2="400" y2="285" stroke="#94a3b8" stroke-width="2.5"/><line x1="475" y1="158" x2="475" y2="285" stroke="#94a3b8" stroke-width="2.5"/><line x1="550" y1="158" x2="550" y2="285" stroke="#94a3b8" stroke-width="2.5"/></svg>`,
  15: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef5ef"/><rect x="0" y="385" width="800" height="115" fill="#d4e6d7"/><circle cx="400" cy="255" r="115" fill="#ffffff" stroke="#334155" stroke-width="4"/><polygon points="400,215 438,242 423,287 377,287 362,242" fill="#1e293b"/><line x1="400" y1="215" x2="400" y2="170" stroke="#1e293b" stroke-width="4"/><line x1="438" y1="242" x2="482" y2="225" stroke="#1e293b" stroke-width="4"/><line x1="423" y1="287" x2="452" y2="328" stroke="#1e293b" stroke-width="4"/><line x1="377" y1="287" x2="348" y2="328" stroke="#1e293b" stroke-width="4"/><line x1="362" y1="242" x2="318" y2="225" stroke="#1e293b" stroke-width="4"/></svg>`,
  16: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#fdf5e8"/><rect x="0" y="385" width="800" height="115" fill="#efe2ca"/><rect x="245" y="175" width="310" height="195" rx="22" fill="none" stroke="#334155" stroke-width="10"/><rect x="275" y="198" width="250" height="145" rx="14" fill="#d97706" stroke="#92400e" stroke-width="4"/><rect x="305" y="225" width="95" height="65" rx="8" fill="#1e293b"/><circle cx="465" cy="255" r="26" fill="#475569" stroke="#1e293b" stroke-width="4"/><circle cx="465" cy="255" r="10" fill="#cbd5e1"/><text x="352" y="263" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#4ade80">220V AC</text></svg>`,
  17: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#fdf2f0"/><rect x="0" y="385" width="800" height="115" fill="#f2deda"/><polygon points="265,215 515,125 515,305 265,248" fill="#dc2626" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/><rect x="225" y="212" width="45" height="36" rx="6" fill="#1e293b"/><path d="M315,258 L298,332 L335,340 L354,265 Z" fill="#1e293b"/><path d="M540,185 Q568,215 540,245" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><path d="M562,162 Q602,215 562,268" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/></svg>`,
  18: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eef4f2"/><rect x="0" y="385" width="800" height="115" fill="#d5e4de"/><path d="M195,355 Q195,155 400,155 Q605,155 605,355 Z" fill="#f97316" stroke="#c2410c" stroke-width="4"/><path d="M250,355 Q275,180 400,155 Q525,180 550,355 Z" fill="#fb923c"/><polygon points="355,355 400,235 445,355" fill="#1e293b"/><rect x="180" y="350" width="440" height="14" rx="4" fill="#334155"/></svg>`,
  19: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#f2f3f7"/><rect x="0" y="385" width="800" height="115" fill="#e0e3ec"/><line x1="210" y1="225" x2="175" y2="385" stroke="#475569" stroke-width="9" stroke-linecap="round"/><line x1="270" y1="225" x2="305" y2="385" stroke="#475569" stroke-width="9" stroke-linecap="round"/><line x1="530" y1="225" x2="495" y2="385" stroke="#475569" stroke-width="9" stroke-linecap="round"/><line x1="590" y1="225" x2="625" y2="385" stroke="#475569" stroke-width="9" stroke-linecap="round"/><rect x="160" y="205" width="480" height="22" rx="8" fill="#164e43" stroke="#0f3830" stroke-width="3"/><ellipse cx="400" cy="348" rx="135" ry="26" fill="#0284c7" stroke="#0369a1" stroke-width="4"/><ellipse cx="535" cy="348" rx="14" ry="26" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/></svg>`,
  20: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#fef8ea"/><rect x="0" y="385" width="800" height="115" fill="#f3e6c8"/><path d="M235,235 Q235,120 355,120 Q475,120 475,235 Z" fill="#eab308" stroke="#a16207" stroke-width="4"/><rect x="205" y="230" width="295" height="18" rx="9" fill="#facc15" stroke="#a16207" stroke-width="3"/><line x1="355" y1="120" x2="355" y2="230" stroke="#ca8a04" stroke-width="5"/><path d="M475,245 L555,215 L625,275 L595,305 L565,278 L565,382 L475,382 Z" fill="#f59e0b" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/><line x1="485" y1="345" x2="555" y2="345" stroke="#fef08a" stroke-width="7"/></svg>`
};

const makeItemImage = (id, name = "", cat = "") => {
  if (itemSvgMarkup[id]) {
    return svgToDataUrl(itemSvgMarkup[id]);
  }
  const key = `${name} ${cat}`.toLowerCase();
  const matched = defaultItems.find(it => {
    const firstWord = it.name.toLowerCase().split(/\s+/)[0];
    return firstWord && key.includes(firstWord);
  });
  if (matched && itemSvgMarkup[matched.id]) {
    return svgToDataUrl(itemSvgMarkup[matched.id]);
  }
  const palettes = {
    Medical: ["#eef4f2", "#164e43", "#2d8a72"],
    Events: ["#f3f1ec", "#744c28", "#c58a4a"],
    Tools: ["#eff3f6", "#334155", "#64748b"],
    Sports: ["#eef5ef", "#245a78", "#4e93b4"],
    Emergency: ["#fdf5e8", "#8a4b32", "#c46d47"]
  };
  const [background, dark, accent] = palettes[cat] || ["#eef3f2", "#334155", "#64748b"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="${background}"/><rect x="0" y="385" width="800" height="115" fill="${accent}" opacity=".16"/><rect x="275" y="155" width="250" height="185" rx="20" fill="#ffffff" stroke="${dark}" stroke-width="6"/><path d="M350 155v-26h100v26" fill="none" stroke="${dark}" stroke-width="6"/><circle cx="400" cy="248" r="38" fill="${accent}" opacity=".25" stroke="${dark}" stroke-width="5"/></svg>`;
  return svgToDataUrl(svg);
};

/* 20 Barangay Items from Hiram Catalog */
const defaultItems = [
  { id: 1, name: "Blood Pressure Monitor", cat: "Medical", status: "Available", qty: 4, img: makeItemImage(1, "Blood Pressure Monitor", "Medical"), cust: "Barangay Health Center — Nurse Ana", desc: "Automatic arm-cuff blood pressure monitor for home health checkups.", rules: ["Minimum 3 days borrowing period", "Keep away from water", "Report any error readings"] },
  { id: 2, name: "Wheelchair", cat: "Medical", status: "Available", qty: 3, img: makeItemImage(2, "Wheelchair", "Medical"), cust: "Barangay Health Center — Nurse Ana", desc: "Foldable adult wheelchair for senior citizens and persons with disability.", rules: ["Barangay residents only", "3 to 14 days borrowing period", "Leave a valid ID at the Health Center"] },
  { id: 3, name: "Crutches", cat: "Medical", status: "Available", qty: 5, img: makeItemImage(3, "Crutches", "Medical"), cust: "Barangay Health Center — Nurse Ana", desc: "Adjustable underarm crutches with rubber tips for recovery and mobility support.", rules: ["Check rubber tips before use", "Minimum 3 days, max 14 days", "Return clean and dry"] },
  { id: 4, name: "Speaker", cat: "Events", status: "Available", qty: 2, img: makeItemImage(4, "Speaker", "Events"), cust: "Barangay Hall — Ms. Reyes", desc: "Portable amplified speaker for barangay assemblies, meetings, and community events.", rules: ["Minimum 3 days reservation", "Return before 6:00 PM", "Keep covered if used outdoors"] },
  { id: 5, name: "Foldable Tables", cat: "Events", status: "Available", qty: 10, img: makeItemImage(5, "Foldable Tables", "Events"), cust: "Barangay Hall — Ms. Reyes", desc: "Sturdy folding tables for gatherings, registration desks, and community meals.", rules: ["Return clean and dry", "3 to 7 days borrowing period", "Do not place hot pots directly on top"] },
  { id: 6, name: "Mono Block Chair", cat: "Events", status: "Available", qty: 80, img: makeItemImage(6, "Mono Block Chair", "Events"), cust: "Barangay Hall — Ms. Reyes", desc: "Stackable monobloc chairs for fiestas, assemblies, and family occasions.", rules: ["Count on pickup and return", "Minimum 3 days borrowing period", "Wipe off dirt before returning"] },
  { id: 7, name: "Tent", cat: "Events", status: "Available", qty: 4, img: makeItemImage(7, "Tent", "Events"), cust: "Barangay Hall — Ms. Reyes", desc: "Canopy tent for wakes, outdoor programs, and neighborhood events.", rules: ["Return clean, folded, and dry", "3 to 7 days borrowing period", "Borrower pays for torn canvas or bent poles"] },
  { id: 8, name: "Ladder", cat: "Tools", status: "Under Repair", qty: 0, img: makeItemImage(8, "Ladder", "Tools"), cust: "Barangay Maintenance — Mr. Santos", desc: "Extendable utility ladder for roof inspections and minor repairs.", rules: ["Two adults needed to carry", "Minimum 3 days borrowing period", "Set up on firm, level ground"] },
  { id: 9, name: "Hammer", cat: "Tools", status: "Available", qty: 6, img: makeItemImage(9, "Hammer", "Tools"), cust: "Barangay Maintenance — Mr. Santos", desc: "Claw hammer for carpentry, repairs, and purok maintenance tasks.", rules: ["Minimum 3 days borrowing period", "Return clean and intact"] },
  { id: 10, name: "Wood Cutter", cat: "Tools", status: "Available", qty: 2, img: makeItemImage(10, "Wood Cutter", "Tools"), cust: "Barangay Maintenance — Mr. Santos", desc: "Power wood cutter for trimming lumber and clearing fallen branches.", rules: ["Wear safety gear during operation", "Minimum 3 days borrowing period", "Clean sawdust and debris before return"] },
  { id: 11, name: "Keys Bolt", cat: "Tools", status: "Available", qty: 4, img: makeItemImage(11, "Keys Bolt", "Tools"), cust: "Barangay Maintenance — Mr. Santos", desc: "Bolt and key hardware kit for tightening fittings, fixtures, and equipment.", rules: ["Count all pieces on pickup and return", "Minimum 3 days borrowing period", "Keep in case when not in use"] },
  { id: 12, name: "Basketball Ball", cat: "Sports", status: "Available", qty: 6, img: makeItemImage(12, "Basketball Ball", "Sports"), cust: "SK Council — Jun Dela Cruz", desc: "Official-size basketball for barangay court games and youth practice.", rules: ["Minimum 3 days borrowing period", "Return before 8:00 PM", "Replace if lost or damaged"] },
  { id: 13, name: "Volleyball Ball", cat: "Sports", status: "Available", qty: 6, img: makeItemImage(13, "Volleyball Ball", "Sports"), cust: "SK Council — Jun Dela Cruz", desc: "Standard volleyball for recreational matches and community tournaments.", rules: ["Minimum 3 days borrowing period", "Return before 8:00 PM", "Replace if lost or damaged"] },
  { id: 14, name: "Volleyball Net", cat: "Sports", status: "Available", qty: 3, img: makeItemImage(14, "Volleyball Net", "Sports"), cust: "SK Council — Jun Dela Cruz", desc: "Portable volleyball net set for court and open-area games.", rules: ["Minimum 3 days borrowing period", "Fold and tie neatly after use", "Check net lines before returning"] },
  { id: 15, name: "Soccerball", cat: "Sports", status: "Available", qty: 5, img: makeItemImage(15, "Soccerball", "Sports"), cust: "SK Council — Jun Dela Cruz", desc: "Standard soccer ball for field games and youth sports activities.", rules: ["Minimum 3 days borrowing period", "Return before 8:00 PM", "Wipe off mud before returning"] },
  { id: 16, name: "Portable Generator Set", cat: "Emergency", status: "Available", qty: 2, img: makeItemImage(16, "Portable Generator Set", "Emergency"), cust: "BDRRMC Office — Mr. Lim", desc: "Portable power generator for outages, relief operations, and emergency response.", rules: ["Priority for emergencies and outages", "Fuel provided by borrower", "Do not run indoors"] },
  { id: 17, name: "Megaphone with Siren", cat: "Emergency", status: "Available", qty: 5, img: makeItemImage(17, "Megaphone with Siren", "Emergency"), cust: "BDRRMC Office — Mr. Lim", desc: "Handheld megaphone with built-in siren for advisories and evacuation alerts.", rules: ["Priority for typhoon and emergency alerts", "Return with working batteries/charge"] },
  { id: 18, name: "Modular Evacuation Tents", cat: "Emergency", status: "Available", qty: 6, img: makeItemImage(18, "Modular Evacuation Tents", "Emergency"), cust: "BDRRMC Office — Mr. Lim", desc: "Modular shelter tents for temporary housing and disaster response.", rules: ["Dry completely before packing", "Return all poles and pegs"] },
  { id: 19, name: "Folding Cots & Sleeping Mats", cat: "Emergency", status: "Borrowed", qty: 0, img: makeItemImage(19, "Folding Cots & Sleeping Mats", "Emergency"), cust: "BDRRMC Office — Mr. Lim", desc: "Portable folding cots and sleeping mats for evacuation centers and relief needs.", rules: ["Clean and dry before returning", "Report any torn fabric or broken frames"] },
  { id: 20, name: "Hard Hats & Rain Gear", cat: "Emergency", status: "Available", qty: 10, img: makeItemImage(20, "Hard Hats & Rain Gear", "Emergency"), cust: "BDRRMC Office — Mr. Lim", desc: "Protective hard hats and rain gear for field response, rescue, and wet weather.", rules: ["Return clean and dry", "Check straps and seams before return"] }
];

const seedReqs = [
  { id: 1, item: 19, qty: 4, name: "Maria Lopez", zone: "Zone 3", phone: "09171234567", from: day(-5), to: day(-1), status: "Approved" },
  { id: 2, item: 6, qty: 20, name: "Carlo Tan", zone: "Zone 2", phone: "09281234567", from: day(-1), to: day(3), status: "Approved" },
  { id: 3, item: 7, qty: 1, name: "Josefa Cruz", zone: "Zone 4", phone: "09351234567", from: day(1), to: day(5), status: "Pending" },
  { id: 4, item: 9, qty: 2, name: "Paolo Reyes", zone: "Zone 1", phone: "09451234567", from: day(-7), to: day(-3), status: "Returned" }
];

const sampleResidents = [
  { name: "Juan Dela Cruz", zone: "Zone 1", phone: "09171234567" },
  { name: "Maria Lopez", zone: "Zone 3", phone: "09181112233" }
];

const normalizeItem = raw => {
  const original = defaultItems.find(i => i.id === raw.id);
  const name = raw.name || original?.name || "Barangay Item";
  const cat = raw.cat || original?.cat || "Community";
  const fallbackImg = makeItemImage(raw.id, name, cat);
  const validImg = typeof raw.img === "string" && raw.img.startsWith("data:image/svg+xml")
    ? raw.img
    : fallbackImg;
  return { ...original, ...raw, name, cat, img: validImg };
};

let items = defaultItems.map(normalizeItem);
let reqs = seedReqs;
let currentUser = null;
let sel = null;
let sort = { k: "from", d: 1 };
const shortZone = zone => String(zone).match(/zone\s*\d+/i)?.[0].replace(/\s+/g, " ") || "Resident";

try {
  const savedItems = JSON.parse(localStorage.getItem("hiram-items-v1"));
  if (Array.isArray(savedItems) && savedItems.length) {
    items = savedItems.map(normalizeItem);
  }
  const s = JSON.parse(localStorage.getItem("hiram-reqs-v6"));
  if (Array.isArray(s)) reqs = s.map(r => ({ qty: 1, zone: "Zone 1", ...r, zone: shortZone(r.zone) }));
  const sess = JSON.parse(sessionStorage.getItem("hiram-session"));
  if (sess && (sess.role === "resident" || sess.role === "admin")) currentUser = sess.role === "resident" ? { ...sess, zone: shortZone(sess.zone) } : sess;
  else if (sess) sessionStorage.removeItem("hiram-session");
} catch (e) {}

const saveItems = () => { try { localStorage.setItem("hiram-items-v1", JSON.stringify(items)); } catch (e) {} };
const saveReqs = () => { try { localStorage.setItem("hiram-reqs-v6", JSON.stringify(reqs)); } catch (e) {} };
const saveSession = () => {
  try {
    if (currentUser) sessionStorage.setItem("hiram-session", JSON.stringify(currentUser));
    else sessionStorage.removeItem("hiram-session");
  } catch (e) {}
};

const item = id => items.find(i => i.id === id) || items[0];
const isOver = r => r.status === "Approved" && r.to < day(0);
const lbl = r => isOver(r) ? "Overdue" : r.status;
const bcls = s => "b-" + (s === "Under Repair" ? "Repair" : s);
const badge = s => `<span class="badge ${bcls(s)}">${s}</span>`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function attachImageFallback(container) {
  container.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      const id = Number(img.dataset.itemId) || 0;
      const name = img.dataset.itemName || "";
      const cat = img.dataset.itemCat || "";
      img.src = makeItemImage(id, name, cat);
    }, { once: true });
  });
}

function toast(m) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = m;
  t.setAttribute("role", "status");
  document.body.append(t);
  setTimeout(() => t.remove(), 3000);
}

/* Theme (US 2.3) */
function toggleTheme() {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("hiram-theme", r.dataset.theme); } catch (e) {}
}
$("#theme").onclick = toggleTheme;
$("#theme-auth").onclick = toggleTheme;
try {
  const t = localStorage.getItem("hiram-theme");
  if (t) document.documentElement.dataset.theme = t;
} catch (e) {}

/* Sample Auth Tabs & Forms (No Username / Password) */
function switchAuthTab(mode) {
  const map = {
    signin: ["#tab-signin", "#signin-form"],
    signup: ["#tab-signup", "#signup-form"],
    admin: ["#tab-admin", "#admin-login-form"]
  };
  Object.entries(map).forEach(([k, [tab, form]]) => {
    const active = k === mode;
    $(tab).setAttribute("aria-selected", active);
    $(form).hidden = !active;
  });
  ["#si-err", "#su-err", "#alog-err"].forEach(s => $(s).textContent = "");
}
$("#tab-signin").onclick = () => switchAuthTab("signin");
$("#tab-signup").onclick = () => switchAuthTab("signup");
$("#tab-admin").onclick = () => switchAuthTab("admin");

$("#signin-form").addEventListener("submit", e => {
  e.preventDefault();
  const idx = Number($("#si-sample").value) || 0;
  const chosen = sampleResidents[idx] || sampleResidents[0];
  enterApp({ role: "resident", ...chosen });
  toast(`Signed in as sample resident: ${chosen.name}`);
});

$("#signup-form").addEventListener("submit", e => {
  e.preventDefault();
  const rawName = $("#su-name").value.trim();
  const name = rawName || "Sample Resident";
  const zone = $("#su-zone").value || "Zone 1";
  const phone = $("#su-phone").value.trim() || "09170000000";
  enterApp({ role: "resident", name, zone, phone });
  toast(`Sample account active: ${name}`);
});

$("#admin-login-form").addEventListener("submit", e => {
  e.preventDefault();
  enterApp({ role: "admin", name: "Sample Admin", zone: "Barangay Hall", phone: "" });
  toast("Signed in as Sample Admin.");
});

function enterApp(user) {
  currentUser = user.role === "resident" ? { ...user, zone: shortZone(user.zone) } : user;
  saveSession();
  $("#auth-gate").hidden = true;
  $("#app-shell").hidden = false;

  const isAdmin = user.role === "admin";

  $("#nav-admin").hidden = !isAdmin;
  $("#nav-mine").hidden = isAdmin;

  $("#user-label").textContent = user.name;
  $("#role-label").textContent = isAdmin ? "Admin" : shortZone(user.zone);
  $("#switch-account").textContent = "Sign Out";

  show(isAdmin ? "admin" : "browse");
}

$("#switch-account").onclick = () => {
  currentUser = null;
  saveSession();
  $("#app-shell").hidden = true;
  $("#auth-gate").hidden = false;
  switchAuthTab("signin");
};

/* Navigation */
function show(v) {
  ["browse", "mine", "admin"].forEach(x => { $("#v-" + x).hidden = x !== v; });
  document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-current", b.dataset.v === v));
  $("#nav").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  if (v === "browse") renderGrid();
  if (v === "mine") renderMine();
  if (v === "admin") renderAdmin();
  scrollTo(0, 0);
}

$("#nav").onclick = e => { if (e.target.dataset.v) show(e.target.dataset.v); };
$("#burger").onclick = () => {
  const o = $("#nav").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", o);
};

/* Browse Items (US 2.1, US 2.2) */
function renderGrid() {
  const q = $("#q").value.trim().toLowerCase(), c = $("#fc").value, s = $("#fs").value;
  const list = items.filter(i => i.name.toLowerCase().includes(q) && (!c || i.cat === c) && (!s || i.status === s));
  $("#count").textContent = `${list.length} of ${items.length} items`;
  $("#grid").innerHTML = list.length ? list.map(i => `
    <button class="card" data-id="${i.id}">
      <div class="ph"><img src="${i.img}" alt="${esc(i.name)}" data-item-id="${i.id}" data-item-name="${esc(i.name)}" data-item-cat="${esc(i.cat)}"></div>
      <div class="cb">
        <div class="meta">${esc(i.cat)}</div>
        <h3>${esc(i.name)}</h3>
        <div class="row">${badge(i.status)}<span class="meta">Qty: ${i.qty}</span></div>
      </div>
    </button>`).join("") : `<div class="empty" style="grid-column:1/-1">No items match your search. Try another name or clear the filters.</div>`;
  attachImageFallback($("#grid"));
}
["#q", "#fc", "#fs"].forEach(s => $(s).addEventListener("input", renderGrid));
$("#grid").onclick = e => { const c = e.target.closest(".card"); if (c) openItem(+c.dataset.id); };
/* Modal (US 3.1, US 3.2) */
function openItem(id) {
  sel = item(id);
  $("#dph").innerHTML = `<img src="${sel.img}" alt="${esc(sel.name)}" data-item-id="${sel.id}" data-item-name="${esc(sel.name)}" data-item-cat="${esc(sel.cat)}">`;
  attachImageFallback($("#dph"));
  $("#dt").textContent = sel.name;
  $("#dbadge").innerHTML = badge(sel.status);
  $("#dd").textContent = sel.desc;
  $("#dm").innerHTML = `<strong>Custodian:</strong> ${esc(sel.cust)} &nbsp;•&nbsp; <strong>Available:</strong> ${sel.qty}`;
  $("#dr").innerHTML = sel.rules.map(r => `<li>${esc(r)}</li>`).join("");

  const unavailable = sel.status !== "Available" || sel.qty < 1;
  const isAdmin = currentUser && currentUser.role === "admin";

  $("#req").hidden = isAdmin;
  $("#req").disabled = unavailable;
  $("#req").textContent = "Request to Borrow";
  $("#req").title = unavailable ? "This item cannot be borrowed right now." : "";

  $("#fwrap").hidden = true;
  $("#dacts").hidden = false;
  $("#form").reset();
  $("#fqty").max = sel.qty;
  $("#fqty").value = 1;
  $("#qhint").textContent = `Up to ${sel.qty} available`;
  clearErr();
  $("#dlg").showModal();
}


$("#close").onclick = () => $("#dlg").close();
$("#req").onclick = () => {
  if (!currentUser) {
    $("#dlg").close();
    $("#switch-account").click();
    toast("Please use sample Sign In or Sign Up to request an item.");
    return;
  }
  $("#borrower-banner").innerHTML = `<strong>Borrower:</strong> ${esc(currentUser.name)} &nbsp;•&nbsp; <strong>Address/Purok:</strong> ${esc(currentUser.zone)}`;
  $("#fwrap").hidden = false;
  $("#dacts").hidden = true;
  const today = day(0);
  $("#fb").min = today;
  $("#fb").value = today;
  syncReturnBounds(true);
  $("#fb").focus();
};
$("#back").onclick = () => {
  $("#fwrap").hidden = true;
  $("#dacts").hidden = false;
};
$("#dlg").addEventListener("click", e => { if (e.target === $("#dlg")) $("#dlg").close(); });

/* Return Date Minimum 3 Days After Borrow Date (US 3.2) */
function syncReturnBounds(autoSet = false) {
  const b = $("#fb").value;
  if (!b) {
    $("#fr").removeAttribute("min");
    $("#rhint").textContent = "Minimum 3 days after borrow date";
    return;
  }
  const minRet = addDays(b, 3);
  $("#fr").min = minRet;
  $("#rhint").textContent = `Earliest return date: ${minRet} (at least 3 days)`;
  if (autoSet || !$("#fr").value || $("#fr").value < minRet) {
    $("#fr").value = minRet;
  }
}

$("#fb").addEventListener("change", () => {
  syncReturnBounds(true);
  if ($("#fb").classList.contains("bad") || $("#fr").classList.contains("bad")) validate();
});
/* Form Validation (US 3.2) */
const F = { b: "#fb", r: "#fr", q: "#fqty" };
function setErr(k, m) {
  $("#e" + k).textContent = m;
  $(F[k]).classList.toggle("bad", !!m);
  $(F[k]).setAttribute("aria-invalid", !!m);
}
function clearErr() { Object.keys(F).forEach(k => setErr(k, "")); }

function validate() {
  clearErr();
  let ok = true;
  const bad = (k, m) => { setErr(k, m); ok = false; };
  const b = $("#fb").value,
        r = $("#fr").value;
  const qty = $("#fqty").valueAsNumber;

  if (!b) bad("b", "Pick a borrow date.");
  else if (b < day(0)) bad("b", "Borrow date cannot be in the past.");
  if (!r) bad("r", "Pick a return date.");
  else if (b && r < addDays(b, 3)) bad("r", "Return date must be at least 3 days after the borrow date.");
  if (!Number.isInteger(qty) || qty < 1) bad("q", "Enter a whole number of items.");
  else if (qty > sel.qty) bad("q", `Only ${sel.qty} available.`);
  return ok;
}


$("#form").addEventListener("submit", e => {
  e.preventDefault();
  if (!validate() || !currentUser) return;
  const qty = $("#fqty").valueAsNumber;
  const phone = currentUser.phone || "";
  reqs.push({
    id: Date.now(),
    item: sel.id,
    qty,
    name: currentUser.name,
    zone: currentUser.zone,
    phone,
    from: $("#fb").value,
    to: $("#fr").value,
    status: "Pending"
  });
  saveReqs();
  $("#dlg").close();
  toast(`Request sent for ${qty} × ${sel.name}.`);
});

Object.values(F).forEach(s => $(s).addEventListener("input", () => { if ($(s).classList.contains("bad")) validate(); }));

/* My Requests (US 3.3) */
function renderMine() {
  if (!currentUser || currentUser.role !== "resident") {
    $("#mine").innerHTML = `<div class="empty">Sign in as a sample resident to view your borrow requests.</div>`;
    return;
  }
  const m = reqs.filter(r => r.name.toLowerCase() === currentUser.name.toLowerCase() && r.zone === currentUser.zone).reverse();
  $("#mine").innerHTML = m.length ? `
    <div class="tw">
      <table>
        <thead><tr><th>Item</th><th>Qty</th><th>Contact</th><th>Borrow Date</th><th>Return Date</th><th>Status</th></tr></thead>
        <tbody>${m.map(r => `<tr><td><strong>${esc(item(r.item).name)}</strong></td><td>${r.qty || 1}</td><td>${esc(r.phone || "—")}</td><td>${r.from}</td><td>${r.to}</td><td>${badge(lbl(r))}</td></tr>`).join("")}</tbody>
      </table>
    </div>` : `<div class="empty">You have not sent any requests yet. Open an available item and click Request to Borrow.</div>`;
}

/* Admin Dashboard (US 4.1, US 4.2, US 4.3) */
const cols = [
  ["item", "Item"],
  ["qty", "Qty"],
  ["name", "Borrower"],
  ["zone", "Address / Purok"],
  ["phone", "Contact"],
  ["from", "Borrow Date"],
  ["to", "Due Date"],
  ["status", "Status"]
];
const val = (r, k) => k === "item" ? item(r.item).name : k === "status" ? lbl(r) : (r[k] ?? 1);

function renderAdmin() {
  const borrowed = reqs.filter(r => r.status === "Approved").length;
  const over = reqs.filter(isOver).length;
  const pending = reqs.filter(r => r.status === "Pending").length;

  $("#sum").innerHTML = [
    [items.length, "Total Items"],
    [borrowed, "Currently Borrowed"],
    [over, "Overdue"],
    [pending, "Pending Requests"]
  ].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");

  $("#thead").innerHTML = cols.map(([k, l]) => `<th aria-sort="${sort.k === k ? (sort.d > 0 ? "ascending" : "descending") : "none"}"><button data-k="${k}">${l}${sort.k === k ? (sort.d > 0 ? " ▲" : " ▼") : ""}</button></th>`).join("") + "<th>Actions</th>";

  const rows = [...reqs].sort((a, b) => {
    if (sort.k === "qty") return ((a.qty || 1) - (b.qty || 1)) * sort.d;
    return String(val(a, sort.k)).localeCompare(String(val(b, sort.k))) * sort.d;
  });

  $("#tbody").innerHTML = rows.length ? rows.map(r => `
    <tr>
      <td><strong>${esc(item(r.item).name)}</strong></td>
      <td>${r.qty || 1}</td>
      <td>${esc(r.name)}</td>
      <td>${esc(shortZone(r.zone))}</td>
      <td>${esc(r.phone || "—")}</td>
      <td>${r.from}</td>
      <td>${r.to}</td>
      <td>${badge(lbl(r))}</td>
      <td>
        <div class="act-group">
          ${r.status === "Pending"
            ? `<button class="btn sm" data-a="ok" data-id="${r.id}">Approve</button>
               <button class="btn sm danger" data-a="rej" data-id="${r.id}">Reject</button>`
            : r.status === "Approved"
            ? `<button class="btn sm alt" data-a="ret" data-id="${r.id}">Mark Returned</button>`
            : ""}
          <button class="btn sm danger" data-a="del" data-id="${r.id}" aria-label="Delete request for ${esc(r.name)}">Delete</button>
        </div>
      </td>
    </tr>`).join("") : `<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:28px">No borrow requests found.</td></tr>`;

  renderInventoryTable();
}

function renderInventoryTable() {
  $("#inv-tbody").innerHTML = items.map(it => `
    <tr>
      <td><strong>${esc(it.name)}</strong></td>
      <td>${esc(it.cat)}</td>
      <td>${esc(it.cust)}</td>
      <td>${it.qty}</td>
      <td>${badge(it.status)}</td>
      <td>
        <div class="act-group">
          <button class="btn sm alt" data-inv="dec" data-id="${it.id}" ${it.qty <= 0 ? "disabled" : ""}>-1</button>
          <button class="btn sm alt" data-inv="inc" data-id="${it.id}">+1</button>
          <select data-inv-status="${it.id}" aria-label="Status for ${esc(it.name)}" style="padding:5px 10px;font-size:0.83rem;width:auto">
            <option value="Available" ${it.status === "Available" ? "selected" : ""}>Available</option>
            <option value="Borrowed" ${it.status === "Borrowed" ? "selected" : ""}>Borrowed</option>
            <option value="Under Repair" ${it.status === "Under Repair" ? "selected" : ""}>Under Repair</option>
          </select>
        </div>
      </td>
    </tr>
  `).join("");
}

$("#thead").onclick = e => {
  const k = e.target.dataset.k;
  if (!k) return;
  sort = { k, d: sort.k === k ? -sort.d : 1 };
  renderAdmin();
};

$("#tbody").onclick = e => {
  const a = e.target.dataset.a;
  if (!a) return;
  const idx = reqs.findIndex(x => x.id == e.target.dataset.id);
  if (idx === -1) return;
  const r = reqs[idx], it = item(r.item), q = r.qty || 1;

  if (a === "ok") {
    if (it.qty < q) { toast(`Not enough stock left for ${it.name} (${it.qty} available).`); return; }
    r.status = "Approved";
    it.qty -= q;
    if (it.qty <= 0) { it.qty = 0; it.status = "Borrowed"; }
    toast(`Approved ${q} × ${it.name} for ${r.name}.`);
  } else if (a === "rej") {
    r.status = "Rejected";
    toast(`Rejected request from ${r.name}.`);
  } else if (a === "ret") {
    r.status = "Returned";
    it.qty += q;
    if (it.status !== "Under Repair") it.status = "Available";
    toast(`Marked ${q} × ${it.name} as returned.`);
  } else if (a === "del") {
    if (!confirm(`Delete ${r.name}'s request for ${q} × ${it.name}?`)) return;
    if (r.status === "Approved") {
      it.qty += q;
      if (it.status !== "Under Repair") it.status = "Available";
    }
    reqs.splice(idx, 1);
    toast(`Deleted request from ${r.name}.`);
  }

  saveItems();
  saveReqs();
  renderGrid();
  renderAdmin();
};

$("#inv-tbody").onclick = e => {
  const act = e.target.dataset.inv;
  if (!act) return;
  const it = item(+e.target.dataset.id);
  if (act === "inc") {
    it.qty += 1;
    if (it.status === "Borrowed" && it.qty > 0) it.status = "Available";
  } else if (act === "dec" && it.qty > 0) {
    it.qty -= 1;
    if (it.qty === 0 && it.status === "Available") it.status = "Borrowed";
  }
  saveItems();
  renderGrid();
  renderAdmin();
  toast(`Updated stock for ${it.name} (${it.qty}).`);
};

$("#inv-tbody").onchange = e => {
  const id = e.target.dataset.invStatus;
  if (!id) return;
  const it = item(+id);
  it.status = e.target.value;
  if (it.status === "Under Repair") it.qty = 0;
  saveItems();
  renderGrid();
  renderAdmin();
  toast(`Set ${it.name} status to ${it.status}.`);
};

/* Boot & Hash Routing from index.html */
const hash = location.hash.replace("#", "");
if (hash === "signup" || hash === "admin" || hash === "signin") {
  switchAuthTab(hash);
}
if (currentUser) {
  enterApp(currentUser);
} else {
  renderGrid();
}