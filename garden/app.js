// Gartendaten (gemäßigtes / mitteleuropäisches Klima, Nordhalbkugel).
// sow = Monate zum Säen oder Pflanzen, harvest = Erntemonate. 1 = Januar ... 12 = Dezember.
const MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

const SEASONS = {
  spring: { name: "Frühling", emoji: "🌱", months: [3, 4, 5], css: "spring", intro: "Der Garten erwacht. Kälteverträgliche Kulturen im Freien aussäen und Wärmeliebende drinnen vorziehen." },
  summer: { name: "Sommer", emoji: "☀️", months: [6, 7, 8], css: "summer", intro: "Hauptwachstumszeit. Schnell wachsende Kulturen säen, empfindliches Gemüse auspflanzen und den Herbst vorbereiten." },
  autumn: { name: "Herbst", emoji: "🍂", months: [9, 10, 11], css: "autumn", intro: "Winterharte Kulturen zum Überwintern säen und Knoblauch und Zwiebeln für das nächste Jahr pflanzen." },
  winter: { name: "Winter", emoji: "❄️", months: [12, 1, 2], css: "winter", intro: "Vor allem Planungszeit. Kulturen mit langer Wachstumszeit drinnen vorziehen und Knoblauch sowie Dicke Bohnen pflanzen." }
};

const VEGETABLES = [
  { name: "Erbsen", emoji: "🫛", sow: [2, 3, 4, 5, 6], harvest: [6, 7, 8, 9], note: "Direkt ins Freie säen; Rankhilfe geben. Frühe Aussaaten sind ab Februar möglich." },
  { name: "Dicke Bohnen", emoji: "🫘", sow: [2, 3, 4, 10, 11], harvest: [5, 6, 7], note: "Winterhart. Herbstaussaaten überwintern und liefern eine frühe Ernte." },
  { name: "Stangen-/Buschbohnen", emoji: "🫘", sow: [5, 6, 7], harvest: [7, 8, 9, 10], note: "Frostempfindlich. Erst nach dem letzten Frost ins Freie säen." },
  { name: "Karotten", emoji: "🥕", sow: [3, 4, 5, 6, 7], harvest: [6, 7, 8, 9, 10, 11], note: "In lockeren, steinfreien Boden säen; Sämlinge vereinzeln." },
  { name: "Rote Bete", emoji: "🟣", sow: [4, 5, 6, 7], harvest: [7, 8, 9, 10], note: "Samen über Nacht einweichen für schnellere Keimung." },
  { name: "Radieschen", emoji: "🌶️", sow: [3, 4, 5, 6, 7, 8, 9], harvest: [4, 5, 6, 7, 8, 9, 10], note: "Erntereif in 4–6 Wochen; alle zwei Wochen nachsäen." },
  { name: "Kartoffeln", emoji: "🥔", sow: [3, 4, 5], harvest: [6, 7, 8, 9], note: "Vorgekeimte Saatkartoffeln pflanzen; Triebe als Frostschutz anhäufeln." },
  { name: "Salat", emoji: "🥬", sow: [3, 4, 5, 6, 7, 8, 9], harvest: [5, 6, 7, 8, 9, 10, 11], note: "In kleinen Portionen säen. Im Hochsommer beschatten, damit er nicht schießt." },
  { name: "Spinat", emoji: "🍃", sow: [3, 4, 8, 9, 10], harvest: [5, 6, 10, 11, 12, 1], note: "Bevorzugt kühles Wetter; schießt bei Sommerhitze." },
  { name: "Grünkohl", emoji: "🥬", sow: [4, 5, 6], harvest: [9, 10, 11, 12, 1, 2], note: "Sehr winterhart; der Geschmack verbessert sich nach Frost." },
  { name: "Kohl", emoji: "🥬", sow: [3, 4, 5, 6, 7], harvest: [7, 8, 9, 10, 11, 12], note: "In Anzuchtschalen vorziehen, nach 5–6 Wochen auspflanzen." },
  { name: "Brokkoli", emoji: "🥦", sow: [3, 4, 5, 6], harvest: [6, 7, 8, 9, 10], note: "Braucht festen, nährstoffreichen Boden und gleichmäßige Wasserversorgung." },
  { name: "Blumenkohl", emoji: "🥦", sow: [3, 4, 5], harvest: [7, 8, 9, 10, 11], note: "Empfindlich gegen Trockenheit und Hitzestress." },
  { name: "Tomaten", emoji: "🍅", sow: [2, 3, 4, 5], harvest: [7, 8, 9, 10], note: "Februar–April drinnen säen; nach dem letzten Frost im Mai auspflanzen." },
  { name: "Paprika & Chili", emoji: "🫑", sow: [1, 2, 3], harvest: [7, 8, 9, 10], note: "Brauchen eine lange Saison: früh im Jahr im Warmen vorziehen." },
  { name: "Gurken", emoji: "🥒", sow: [4, 5, 6], harvest: [7, 8, 9], note: "Im April drinnen säen, ab Ende Mai im Freien." },
  { name: "Zucchini", emoji: "🥒", sow: [4, 5, 6], harvest: [7, 8, 9, 10], note: "Frostempfindlich, sehr ertragreich. Oft ernten." },
  { name: "Kürbis", emoji: "🎃", sow: [4, 5, 6], harvest: [9, 10], note: "Nach dem Frost auspflanzen; braucht viel Platz und reichlich Nährstoffe." },
  { name: "Zuckermais", emoji: "🌽", sow: [4, 5, 6], harvest: [8, 9, 10], note: "In Blöcken (nicht in Reihen) pflanzen für gute Bestäubung." },
  { name: "Zwiebeln", emoji: "🧅", sow: [1, 2, 3, 4, 9, 10], harvest: [7, 8, 9], note: "Samen im Jan–Feb drinnen, Steckzwiebeln im Frühling oder überwinternde Steckzwiebeln im Herbst." },
  { name: "Knoblauch", emoji: "🧄", sow: [10, 11, 12, 1, 2], harvest: [6, 7, 8], note: "Zehen im Herbst pflanzen für die größten Knollen; braucht eine Kälteperiode." },
  { name: "Lauch", emoji: "🌿", sow: [2, 3, 4, 5], harvest: [9, 10, 11, 12, 1, 2, 3], note: "In Saatbeet oder Schalen säen und im Sommer umpflanzen." },
  { name: "Knollensellerie", emoji: "🟤", sow: [2, 3], harvest: [10, 11, 12], note: "Wächst langsam; im Februar drinnen vorziehen." },
  { name: "Speiserüben", emoji: "⚪", sow: [3, 4, 7, 8, 9], harvest: [5, 6, 10, 11, 12], note: "Schnelle Kultur für Frühling und Herbst." },
  { name: "Pastinaken", emoji: "🥕", sow: [3, 4, 5], harvest: [10, 11, 12, 1, 2], note: "Frisches Saatgut verwenden; keimt langsam." },
  { name: "Mangold", emoji: "🌱", sow: [4, 5, 6, 7], harvest: [6, 7, 8, 9, 10, 11], note: "Robust und ertragreich. Äußere Blätter ernten." },
  { name: "Wintersalat & Feldsalat", emoji: "🥗", sow: [8, 9, 10], harvest: [10, 11, 12, 1, 2, 3], note: "Feldsalat und Winterkopfsalat vertragen Kälte; mit Vlies schützen." }
];

function inSeason(list, season) { return list.filter(m => season.months.includes(m)); }
function monthNames(list, order) {
  const sorted = order ? order.filter(m => list.includes(m)) : [...list].sort((a, b) => a - b);
  return sorted.map(m => MONTHS[m - 1]);
}

function renderNav(active) {
  const pages = [
    ["index.html", "Startseite", "home"], ["spring.html", "🌱 Frühling", "spring"], ["summer.html", "☀️ Sommer", "summer"],
    ["autumn.html", "🍂 Herbst", "autumn"], ["winter.html", "❄️ Winter", "winter"], ["calendar.html", "📅 Kalender", "calendar"]
  ];
  document.getElementById("site-header").innerHTML =
    `<div class="inner"><a class="logo" href="index.html">🥕 Almas &amp; Michaels Gartenplan</a>` +
    `<button class="burger" id="burger" aria-label="Menü" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>` +
    `<nav id="menu">` +
    pages.map(p => `<a href="${p[0]}" class="${p[2] === active ? "active" : ""}">${p[1]}</a>`).join("") +
    `</nav></div>`;
  const burger = document.getElementById("burger"), menu = document.getElementById("menu");
  const setOpen = open => { menu.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", e => { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  document.getElementById("site-footer").textContent = "© Almas & Michaels Gartenplan – Zeitangaben gelten als Richtwert für gemäßigtes Klima; passe sie an deine örtlichen Frosttermine an.";
}

function renderSeason(key) {
  const s = SEASONS[key];
  renderNav(key);
  // Monate der Jahreszeit in natürlicher Reihenfolge, z. B. Winter = Dez, Jan, Feb
  const items = VEGETABLES.filter(v => inSeason(v.sow, s).length);
  document.getElementById("content").innerHTML =
    `<div class="banner ${s.css}"><h1>${s.emoji} ${s.name} – was jetzt zu pflanzen ist</h1><p>${s.intro}</p>` +
    `<p class="hint" style="color:#1b2a1d"><strong>${items.length} Gemüsesorten</strong> können gesät oder gepflanzt werden: ${monthNames(s.months, s.months).join(", ")}.</p></div>` +
    `<div class="veg-grid">` + items.map(v =>
      `<div class="veg"><h3>${v.emoji} ${v.name}</h3><dl>` +
      `<dt>Pflanzzeit (${s.name})</dt><dd>${monthNames(inSeason(v.sow, s), s.months).map(m => `<span class="chip sow">${m}</span>`).join("")}</dd>` +
      `<dt>Gesamte Aussaat</dt><dd>${monthNames(v.sow, [1,2,3,4,5,6,7,8,9,10,11,12]).join(", ")}</dd>` +
      `<dt>Ernte</dt><dd>${monthNames(v.harvest).map(m => `<span class="chip harv">${m}</span>`).join("")}</dd></dl>` +
      `<p class="note">${v.note}</p></div>`).join("") + `</div>`;
}

function renderCalendar() {
  renderNav("calendar");
  const keys = Object.keys(SEASONS);
  const summary = keys.map(k => {
    const s = SEASONS[k];
    const names = VEGETABLES.filter(v => inSeason(v.sow, s).length).map(v => v.name);
    return `<div class="box ${s.css}"><h3>${s.emoji} ${s.name}</h3><p><strong>${names.length} zu pflanzen:</strong> ${names.join(", ")}</p></div>`;
  }).join("");
  const seasonOf = m => keys.find(k => SEASONS[k].months.includes(m));
  const head = `<tr><th class="name">Gemüse</th>` + MONTHS.map((n, i) => `<th class="${SEASONS[seasonOf(i + 1)].css}">${n}</th>`).join("") + `</tr>`;
  const rows = VEGETABLES.map(v => `<tr><td class="name">${v.emoji} ${v.name}</td>` +
    MONTHS.map((_, i) => {
      const m = i + 1, a = v.sow.includes(m), b = v.harvest.includes(m);
      const cls = a && b ? "b" : a ? "s" : b ? "h" : "";
      const tip = a && b ? "Aussaat & Ernte" : a ? "Säen / Pflanzen" : b ? "Ernte" : "";
      return `<td class="${cls}" title="${tip}"></td>`;
    }).join("") + `</tr>`).join("");
  document.getElementById("content").innerHTML =
    `<h1 class="page">📅 Pflanzkalender</h1><p>Alle Gemüsesorten auf einen Blick: wann man sie sät oder pflanzt und wann man erntet.</p>` +
    `<div class="summary">${summary}</div>` +
    `<div class="legend"><span class="l-sow">Säen / Pflanzen</span><span class="l-harv">Ernte</span><span class="l-both">Aussaat &amp; Ernte</span></div>` +
    `<div class="table-wrap"><table class="cal"><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}
