// Podaci o bašti (umerena klima, severna hemisfera).
// sow = meseci setve ili sadnje, harvest = meseci berbe. 1 = januar ... 12 = decembar.
const SITE_NAME = "Ibrima's plan sadnje u bašti";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Avg", "Sep", "Okt", "Nov", "Dec"];

const SEASONS = {
  spring: { name: "Proleće", emoji: "🌱", months: [3, 4, 5], css: "spring", intro: "Bašta se budi. Sejte kulture hladnijeg perioda napolju, a one koje vole toplotu započnite u zatvorenom." },
  summer: { name: "Leto", emoji: "☀️", months: [6, 7, 8], css: "summer", intro: "Vrhunac sezone rasta. Sejte brze kulture, rasađujte osetljivo povrće i pripremite se za jesen." },
  autumn: { name: "Jesen", emoji: "🍂", months: [9, 10, 11], css: "autumn", intro: "Sejte otporne kulture za prezimljavanje i sadite beli i crni luk za narednu godinu." },
  winter: { name: "Zima", emoji: "❄️", months: [12, 1, 2], css: "winter", intro: "Uglavnom vreme za planiranje. Kulture duge vegetacije započnite u zatvorenom, a sadite beli luk i bob." }
};

const VEGETABLES = [
  { name: "Grašak", emoji: "🫛", sow: [2, 3, 4, 5, 6], harvest: [6, 7, 8, 9], note: "Seje se direktno napolju; obezbedite oslonac. Rane setve mogu početi u februaru." },
  { name: "Bob", emoji: "🫘", sow: [2, 3, 4, 10, 11], harvest: [5, 6, 7], note: "Otporan na hladnoću. Jesenje setve prezimljavaju za ranu berbu." },
  { name: "Pasulj (puzavac / mahune)", emoji: "🫘", sow: [5, 6, 7], harvest: [7, 8, 9, 10], note: "Osetljiv na mraz. Sejte napolju tek posle poslednjeg mraza." },
  { name: "Šargarepa", emoji: "🥕", sow: [3, 4, 5, 6, 7], harvest: [6, 7, 8, 9, 10, 11], note: "Sejte u rastresito zemljište bez kamenja; proredite klijance." },
  { name: "Cvekla", emoji: "🟣", sow: [4, 5, 6, 7], harvest: [7, 8, 9, 10], note: "Potopite seme preko noći za brže nicanje." },
  { name: "Rotkvice", emoji: "🌶️", sow: [3, 4, 5, 6, 7, 8, 9], harvest: [4, 5, 6, 7, 8, 9, 10], note: "Spremne za 4–6 nedelja; sejte na svake dve nedelje." },
  { name: "Krompir", emoji: "🥔", sow: [3, 4, 5], harvest: [6, 7, 8, 9], note: "Sadite proklijale krtole; zagrnite izdanke zemljom zbog zaštite od mraza." },
  { name: "Salata", emoji: "🥬", sow: [3, 4, 5, 6, 7, 8, 9], harvest: [5, 6, 7, 8, 9, 10, 11], note: "Sejte u manjim serijama. Zasenite usred leta da ne bi precvetala." },
  { name: "Spanać", emoji: "🍃", sow: [3, 4, 8, 9, 10], harvest: [5, 6, 10, 11, 12, 1], note: "Voli hladnije vreme; u letnjim vrućinama ide u cvet." },
  { name: "Kelj", emoji: "🥬", sow: [4, 5, 6], harvest: [9, 10, 11, 12, 1, 2], note: "Veoma otporan; ukus se poboljšava posle mraza." },
  { name: "Kupus", emoji: "🥬", sow: [3, 4, 5, 6, 7], harvest: [7, 8, 9, 10, 11, 12], note: "Počnite u posudama, rasadite posle 5–6 nedelja." },
  { name: "Brokoli", emoji: "🥦", sow: [3, 4, 5, 6], harvest: [6, 7, 8, 9, 10], note: "Treba mu čvrsto, plodno zemljište i ravnomerno zalivanje." },
  { name: "Karfiol", emoji: "🥦", sow: [3, 4, 5], harvest: [7, 8, 9, 10, 11], note: "Osetljiv na sušu i vrućinu." },
  { name: "Paradajz", emoji: "🍅", sow: [2, 3, 4, 5], harvest: [7, 8, 9, 10], note: "Sejte u zatvorenom od februara do aprila; rasadite posle poslednjeg mraza u maju." },
  { name: "Paprike i čili", emoji: "🫑", sow: [1, 2, 3], harvest: [7, 8, 9, 10], note: "Potrebna im je duga sezona: počnite rano u toplom prostoru." },
  { name: "Krastavac", emoji: "🥒", sow: [4, 5, 6], harvest: [7, 8, 9], note: "Sejte u zatvorenom u aprilu, a napolju od kraja maja." },
  { name: "Tikvice", emoji: "🥒", sow: [4, 5, 6], harvest: [7, 8, 9, 10], note: "Osetljive na mraz, veoma rodne. Beru se često." },
  { name: "Bundeva i tikva", emoji: "🎃", sow: [4, 5, 6], harvest: [9, 10], note: "Rasađuju se posle mraza; trebaju im prostor i obilno đubrenje." },
  { name: "Kukuruz šećerac", emoji: "🌽", sow: [4, 5, 6], harvest: [8, 9, 10], note: "Sadite u blokovima (ne u redovima) radi dobrog oprašivanja." },
  { name: "Crni luk", emoji: "🧅", sow: [1, 2, 3, 4, 9, 10], harvest: [7, 8, 9], note: "Seme u januaru–februaru u zatvorenom, arpadžik u proleće ili za prezimljavanje na jesen." },
  { name: "Beli luk", emoji: "🧄", sow: [10, 11, 12, 1, 2], harvest: [6, 7, 8], note: "Sadite čenove na jesen za najkrupnije glavice; potreban mu je hladan period." },
  { name: "Praziluk", emoji: "🌿", sow: [2, 3, 4, 5], harvest: [9, 10, 11, 12, 1, 2, 3], note: "Sejte u lejici ili posudama i rasadite u leto." },
  { name: "Celer (korenasti)", emoji: "🟤", sow: [2, 3], harvest: [10, 11, 12], note: "Sporo raste; započnite u zatvorenom u februaru." },
  { name: "Repa", emoji: "⚪", sow: [3, 4, 7, 8, 9], harvest: [5, 6, 10, 11, 12], note: "Brza kultura za proleće i jesen." },
  { name: "Pastrnjak", emoji: "🥕", sow: [3, 4, 5], harvest: [10, 11, 12, 1, 2], note: "Koristite sveže seme; sporo klija." },
  { name: "Blitva", emoji: "🌱", sow: [4, 5, 6, 7], harvest: [6, 7, 8, 9, 10, 11], note: "Otporna i rodna. Beru se spoljašnji listovi." },
  { name: "Zimska salata i matovilac", emoji: "🥗", sow: [8, 9, 10], harvest: [10, 11, 12, 1, 2, 3], note: "Matovilac i zimska salata podnose hladnoću; zaštitite ih agrotekstilom." }
];

function inSeason(list, season) { return list.filter(m => season.months.includes(m)); }
function monthNames(list, order) {
  const sorted = order ? order.filter(m => list.includes(m)) : [...list].sort((a, b) => a - b);
  return sorted.map(m => MONTHS[m - 1]);
}

function renderNav(active) {
  const pages = [
    ["index.html", "Početna", "home"], ["spring.html", "🌱 Proleće", "spring"], ["summer.html", "☀️ Leto", "summer"],
    ["autumn.html", "🍂 Jesen", "autumn"], ["winter.html", "❄️ Zima", "winter"], ["calendar.html", "📅 Kalendar", "calendar"]
  ];
  document.getElementById("site-header").innerHTML =
    `<div class="inner"><a class="logo" href="index.html">🥕 ${SITE_NAME}</a>` +
    `<button class="burger" id="burger" aria-label="Meni" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>` +
    `<nav id="menu">` +
    pages.map(p => `<a href="${p[0]}" class="${p[2] === active ? "active" : ""}">${p[1]}</a>`).join("") +
    `</nav></div>`;
  const burger = document.getElementById("burger"), menu = document.getElementById("menu");
  const setOpen = open => { menu.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", e => { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  document.getElementById("site-footer").textContent = "© " + SITE_NAME + " – datumi su orijentacioni za umerenu klimu; prilagodite ih lokalnim datumima mraza.";
}

function renderSeason(key) {
  const s = SEASONS[key];
  renderNav(key);
  const items = VEGETABLES.filter(v => inSeason(v.sow, s).length);
  document.getElementById("content").innerHTML =
    `<div class="banner ${s.css}"><h1>${s.emoji} ${s.name} – šta saditi</h1><p>${s.intro}</p>` +
    `<p class="hint" style="color:#1b2a1d"><strong>Povrća: ${items.length}</strong> – može se sejati ili saditi u periodu: ${monthNames(s.months, s.months).join(", ")}.</p></div>` +
    `<div class="veg-grid">` + items.map(v =>
      `<div class="veg"><h3>${v.emoji} ${v.name}</h3><dl>` +
      `<dt>Sadnja (${s.name.toLowerCase()})</dt><dd>${monthNames(inSeason(v.sow, s), s.months).map(m => `<span class="chip sow">${m}</span>`).join("")}</dd>` +
      `<dt>Sve setve</dt><dd>${monthNames(v.sow, [1,2,3,4,5,6,7,8,9,10,11,12]).join(", ")}</dd>` +
      `<dt>Berba</dt><dd>${monthNames(v.harvest).map(m => `<span class="chip harv">${m}</span>`).join("")}</dd></dl>` +
      `<p class="note">${v.note}</p></div>`).join("") + `</div>`;
}

function renderCalendar() {
  renderNav("calendar");
  const keys = Object.keys(SEASONS);
  const summary = keys.map(k => {
    const s = SEASONS[k];
    const names = VEGETABLES.filter(v => inSeason(v.sow, s).length).map(v => v.name);
    return `<div class="box ${s.css}"><h3>${s.emoji} ${s.name}</h3><p><strong>Za sadnju (${names.length}):</strong> ${names.join(", ")}</p></div>`;
  }).join("");
  const seasonOf = m => keys.find(k => SEASONS[k].months.includes(m));
  const head = `<tr><th class="name">Povrće</th>` + MONTHS.map((n, i) => `<th class="${SEASONS[seasonOf(i + 1)].css}">${n}</th>`).join("") + `</tr>`;
  const rows = VEGETABLES.map(v => `<tr><td class="name">${v.emoji} ${v.name}</td>` +
    MONTHS.map((_, i) => {
      const m = i + 1, a = v.sow.includes(m), b = v.harvest.includes(m);
      const cls = a && b ? "b" : a ? "s" : b ? "h" : "";
      const tip = a && b ? "Setva i berba" : a ? "Setva / sadnja" : b ? "Berba" : "";
      return `<td class="${cls}" title="${tip}"></td>`;
    }).join("") + `</tr>`).join("");
  document.getElementById("content").innerHTML =
    `<h1 class="page">📅 Kalendar sadnje</h1><p>Sve povrće na jednom mestu: kada ga sejati ili saditi i kada ga brati.</p>` +
    `<div class="summary">${summary}</div>` +
    `<div class="legend"><span class="l-sow">Setva / sadnja</span><span class="l-harv">Berba</span><span class="l-both">Setva i berba</span></div>` +
    `<div class="table-wrap"><table class="cal"><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}
