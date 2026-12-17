/* Pixel-art icons, drawn as crisp SVG.
   Each icon is a grid of characters; each character maps to a color in `pal`
   ("." is transparent). To add an icon, add an entry here and use its name
   as a project's `icon` in index.html. */
const PIXEL_ICONS = {
  // RFID wristband: orange band around a chip
  wristband: {
    pal: { o: "#f28c38", O: "#c4661c", d: "#3a3a3a", c: "#6fa8dc", C: "#9ff0ff" },
    groups: { band: "oO", chip: "dcC" },
    rows: [
      "....oooooo....",
      "..ooOOOOOOoo..",
      ".oO........Oo.",
      ".oO..dddd..Oo.",
      "oO..dccccd..Oo",
      "oO..dcCCcd..Oo",
      "oO..dcCCcd..Oo",
      "oO..dccccd..Oo",
      ".oO..dddd..Oo.",
      ".oO........Oo.",
      "..ooOOOOOOoo..",
      "....oooooo....",
    ],
  },
  // RFID access card with gold chip and signal waves
  card: {
    pal: { w: "#e8e8e8", g: "#9a9a9a", y: "#e6b422", Y: "#b8891a", s: "#6fa8dc", t: "#6fa8dc", b: "#2f6fae" },
    groups: { card: "wgyYb" },
    rows: [
      "..........t...",
      "...........t..",
      "........s...t.",
      ".........s..t.",
      "wwwwwwwwwww.t.",
      "wbbbbbbbbbw...",
      "wwwwwwwwwww...",
      "wyYyw.....w...",
      "wYyYwgggg.w...",
      "wyYyw.....w...",
      "wwggggggggw...",
      "wwwwwwwwwww...",
    ],
  },
  // Film clapperboard
  clapper: {
    pal: { w: "#f2f2f2", k: "#1e1e1e", a: "#f2f2f2", z: "#1e1e1e", r: "#e24a4a", g: "#6b6b6b", G: "#8a8a8a" },
    groups: { stick: "az" },
    rows: [
      ".............",
      "aazzaazzaazz.",
      "zzaazzaazzaa.",
      ".............",
      "wwkkwwkkwwkkw",
      "GGGGGGGGGGGGG",
      "GgggggggggggG",
      "GgwwwwgwwwwgG",
      "GgggggggggggG",
      "GgwwwwwwwrrgG",
      "GgggggggggggG",
      "GGGGGGGGGGGGG",
    ],
  },
  // Laptop showing code
  laptop: {
    pal: { g: "#bdbdbd", G: "#8a8a8a", b: "#2b4a6f", c: "#9ff0ff", o: "#f28c38" },
    groups: { screen: "bco" },
    rows: [
      ".gggggggggggg.",
      ".gbbbbbbbbbbg.",
      ".gbcbbbbbbbbg.",
      ".gbbcbbbbbbbg.",
      ".gbcbboooobbg.",
      ".gbbbbbbbbbbg.",
      ".gbbbccccbbbg.",
      ".gbbbbbbbbbbg.",
      ".gggggggggggg.",
      "GGGGGGGGGGGGGG",
      ".GGGGGGGGGGGG.",
    ],
  },
  // Calculator: display, number keys, operator keys and "=" key
  calculator: {
    pal: { G: "#7a7a7a", b: "#2b4a6f", d: "#9ff0ff", k: "#e8e8e8", o: "#f28c38", e: "#6fa8dc" },
    groups: { keys: "k" },
    rows: [
      "GGGGGGGGGG",
      "GbbbbbbbbG",
      "GbbbbdddbG",
      "GbbbbbbbbG",
      "GGGGGGGGGG",
      "GkkGkkGooG",
      "GkkGkkGooG",
      "GGGGGGGGGG",
      "GkkGkkGooG",
      "GkkGkkGooG",
      "GGGGGGGGGG",
      "GkkGkkGeeG",
      "GkkGkkGeeG",
      "GGGGGGGGGG",
    ],
  },
  // Finance ledger: green book with a gold coin on the cover
  ledger: {
    pal: { s: "#2c6e40", c: "#3f9b5a", l: "#a8d8b4", p: "#f2f2f2", y: "#e6b422", Y: "#b8891a" },
    groups: { coin: "yY" },
    rows: [
      ".sccccccccc.",
      ".scccccccccp",
      ".sccyyyycccp",
      ".scyYYYYyccp",
      ".scyYyyYyccp",
      ".scyYYYYyccp",
      ".sccyyyycccp",
      ".scccccccccp",
      ".sclllllllcp",
      ".scccccccccp",
      ".sccllllcccp",
      ".scccccccccp",
      "..pppppppppp",
    ],
  },
  // The site's robot mascot
  robot: {
    pal: { o: "#f28c38", s: "#d9d9d9", b: "#2b4a6f", c: "#9ff0ff", g: "#a6a6a6", w: "#ffffff" },
    rows: [
      ".......oo.......",
      "....oooooooo....",
      "...ssssssssss...",
      "...sbbbbbbbbs...",
      "..osbbbbbbbbso..",
      "..osbccbbccbso..",
      "..osbccbbccbso..",
      "..osbbbbbbbbso..",
      "...sbbccccbbs...",
      "...ssssssssss...",
      ".....gggggg.....",
      "..oooooooooooo..",
      "..oowwwwwwwwoo..",
      "..oooooooooooo..",
    ],
  },
};

function pixelSvg(name, size = 16, cls = "icon") {
  const icon = PIXEL_ICONS[name];
  if (!icon) return "";
  const h = icon.rows.length, w = Math.max(...icon.rows.map(r => r.length));
  const n = Math.max(w, h);               // square canvas, icon centered
  const ox = Math.floor((n - w) / 2), oy = Math.floor((n - h) / 2);
  const byChar = {};
  icon.rows.forEach((row, y) => [...row].forEach((ch, x) => {
    const fill = icon.pal[ch];
    if (fill) (byChar[ch] ||= []).push(`<rect x="${x + ox}" y="${y + oy}" width="1" height="1" fill="${fill}"/>`);
  }));
  // Each color letter becomes <g class="p-X">; letters listed in `groups` are
  // wrapped together in <g class="g-name"> so a whole part can move at once.
  const layer = ch => byChar[ch] ? `<g class="p-${ch}">${byChar[ch].join("")}</g>` : "";
  const grouped = new Set(Object.values(icon.groups || {}).join(""));
  let body = Object.keys(byChar).filter(ch => !grouped.has(ch)).map(layer).join("");
  for (const [g, chars] of Object.entries(icon.groups || {}))
    body += `<g class="g-${g}">${[...chars].map(layer).join("")}</g>`;
  return `<svg class="${cls} px px-${name}" viewBox="0 0 ${n} ${n}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
}

/* Icon animations: "near" when the cursor comes within NEAR_PX of an icon,
   "clicked" for a moment after the icon itself is clicked. */
const NEAR_PX = 36;
(() => {
  let mx = -1e4, my = -1e4, queued = false;
  const update = () => {
    queued = false;
    document.querySelectorAll("svg.px.icon").forEach(svg => {
      const r = svg.getBoundingClientRect();
      const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
      svg.classList.toggle("near", d < NEAR_PX);
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; queue(); });
  addEventListener("scroll", queue, { passive: true });
  document.addEventListener("mouseleave", () => { mx = my = -1e4; queue(); });
  addEventListener("click", e => {
    const svg = e.target.closest && e.target.closest("svg.px.icon");
    if (!svg) return;
    e.preventDefault();                   // clicking the icon plays, it doesn't follow the link
    e.stopPropagation();
    svg.classList.remove("clicked"); void svg.getBoundingClientRect(); svg.classList.add("clicked");
    clearTimeout(svg._t); svg._t = setTimeout(() => svg.classList.remove("clicked"), 900);
  }, true);
})();
