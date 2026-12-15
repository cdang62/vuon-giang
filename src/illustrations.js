// Flat SVG drawings for the featured tree cards: the tree, plus a cut fruit at the lower right.
// Each drawing is decorative; the card text names the tree for screen readers.

const BARK = "#7a4f2a";
const BARK_DARK = "#5e3a1d";

const svg = (body) =>
  `<svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;

const ground = (rx = 62) => `<ellipse cx="100" cy="151" rx="${rx}" ry="6" fill="#000" opacity=".13"/>`;

// Round leafy crown made of overlapping circles: dark base, mid tone, light highlights.
function crown({ dark, mid, light }) {
  const blobs = [[62, 74, 26], [138, 74, 26], [100, 52, 32], [78, 92, 22], [122, 92, 22], [100, 80, 28]];
  const base = blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/>`).join("");
  const top = blobs.map(([x, y, r]) => `<circle cx="${x - 3}" cy="${y - 4}" r="${r - 5}" fill="${mid}"/>`).join("");
  const shine = [[54, 62], [92, 38], [130, 60], [72, 80], [110, 66]]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${light}" transform="rotate(-25 ${x} ${y})"/>`).join("");
  return base + top + shine;
}

const trunk = `<path d="M92 150 C94 128 92 112 86 100 L76 90 L84 86 L95 98 L104 84 L113 87 L104 102 C102 116 104 132 107 150 Z" fill="${BARK}"/>
  <path d="M97 148 C98 130 97 116 95 104" stroke="${BARK_DARK}" stroke-width="2" fill="none" opacity=".5"/>`;

const SPOTS = [[68, 82], [92, 66], [116, 74], [134, 86], [84, 100], [110, 100], [58, 66], [128, 60], [100, 88]];

const round = (color, r = 5.5) => ([x, y]) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/><circle cx="${x - 1.8}" cy="${y - 1.8}" r="${r / 3.5}" fill="#fff" opacity=".55"/>`;

function star(cx, cy, outer, inner, fill, stroke) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`;
}

const leafyTree = (fruits, greens = { dark: "#2f6b22", mid: "#4f9a2f", light: "#8cc84b" }) =>
  ground() + trunk + crown(greens) + fruits;

export const ART = {
  guava: () => svg(leafyTree(
    SPOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#b5cf4a" stroke="#7d9a2a" stroke-width="1"/>
      <circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#fff" opacity=".5"/>`).join(""),
    { dark: "#2f6b22", mid: "#4f9a2f", light: "#94cc52" }
  ) + `
    <g transform="translate(176 132)">
      <circle cx="-12" cy="0" r="12" fill="#b5cf4a" stroke="#7d9a2a" stroke-width="1.5"/>
      <circle cx="12" cy="2" r="12" fill="#b5cf4a"/>
      <circle cx="12" cy="2" r="9.5" fill="#f2899a"/>
      <circle cx="12" cy="2" r="4.5" fill="#e8667c"/>
      ${[[9, 0], [14, -1], [11, 5], [15, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#f7e3c8"/>`).join("")}
    </g>`),

  waxapple: () => {
    // Bell-shaped fruit: narrow at the stem, wide and flat at the bottom.
    const bell = (x, y, s = 1, fill = "#c8233a", shine = true) =>
      `<path d="M${x} ${y - 7 * s} C${x + 2.5 * s} ${y - 7 * s} ${x + 7.5 * s} ${y - 1 * s} ${x + 7 * s} ${y + 5 * s} Q${x + 3.5 * s} ${y + 8.5 * s} ${x} ${y + 6 * s} Q${x - 3.5 * s} ${y + 8.5 * s} ${x - 7 * s} ${y + 5 * s} C${x - 7.5 * s} ${y - 1 * s} ${x - 2.5 * s} ${y - 7 * s} ${x} ${y - 7 * s} Z" fill="${fill}"/>` +
      (shine ? `<ellipse cx="${x - 2.5 * s}" cy="${y}" rx="${1.3 * s}" ry="${2.8 * s}" fill="#fff" opacity=".4"/>` : "");
    const clusters = SPOTS.slice(0, 7).map(([x, y]) => bell(x - 4, y, 0.9) + bell(x + 4, y + 2, 0.9, "#a3142d")).join("");
    return svg(leafyTree(clusters, { dark: "#2f6b22", mid: "#4f9a2f", light: "#94cc52" }) + `
      <g transform="translate(176 132)">
        ${bell(-12, 0, 1.9)}
        ${bell(13, 0, 1.9, "#c8233a", false)}
        ${bell(13, 1, 1.45, "#f6f1e4", false)}
        <ellipse cx="13" cy="2" rx="3" ry="5" fill="#e3ead0"/>
      </g>`);
  },

  mango: () => svg(leafyTree(
    SPOTS.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="7" fill="#f2a516" transform="rotate(20 ${x} ${y})"/>
      <ellipse cx="${x + 1.5}" cy="${y - 2}" rx="3.2" ry="4.5" fill="#e0452b" opacity=".75" transform="rotate(20 ${x} ${y})"/>`).join("")
  ) + `
    <g transform="translate(150 122)">
      <rect x="0" y="16" width="56" height="12" rx="2" fill="#a8743f"/>
      <rect x="6" y="2" width="34" height="16" rx="4" fill="#f6b21b"/>
      <path d="M14 2 V18 M22 2 V18 M30 2 V18 M6 10 H40" stroke="#e0901a" stroke-width="1.4"/>
      <ellipse cx="48" cy="10" rx="8" ry="6" fill="#f2a516"/>
    </g>`),

  avocado: () => svg(leafyTree(
    SPOTS.slice(0, 7).map(([x, y]) => `<line x1="${x}" y1="${y - 10}" x2="${x}" y2="${y - 6}" stroke="${BARK}" stroke-width="1.5"/>
      <path d="M${x} ${y - 7} C${x + 5} ${y - 7} ${x + 6} ${y + 6} ${x} ${y + 7} C${x - 6} ${y + 6} ${x - 5} ${y - 7} ${x} ${y - 7} Z" fill="#6f9a2c" stroke="#24420f" stroke-width="1.4"/>
      <ellipse cx="${x - 1.5}" cy="${y - 1}" rx="1.3" ry="2.6" fill="#fff" opacity=".4"/>`).join(""),
    { dark: "#2a5f22", mid: "#3f8a2c", light: "#7cbd4a" }
  ) + `
    <g transform="translate(178 126)">
      <ellipse rx="15" ry="20" fill="#3e6b1f"/>
      <ellipse rx="12" ry="17" fill="#d8e58a"/>
      <circle cy="4" r="7" fill="#8a5a2b"/>
    </g>`),

  jaboticaba: () => {
    const onTrunk = [[95, 140], [101, 132], [94, 124], [103, 118], [97, 110], [91, 102], [106, 96], [84, 92], [110, 90]]
      .map(round("#2b1838", 4.5)).join("");
    const onCrown = [[70, 84], [128, 84], [86, 70], [116, 66], [100, 74]].map(round("#2b1838", 4.5)).join("");
    return svg(leafyTree(onCrown, { dark: "#2a5a22", mid: "#3d7f2b", light: "#78b44a" }) + onTrunk + `
      <g transform="translate(176 134)">
        <circle cx="-12" cy="2" r="8" fill="#2b1838"/><circle cx="2" cy="4" r="8" fill="#3a2250"/>
        <circle cx="14" cy="0" r="8" fill="#e9e4dc" stroke="#2b1838" stroke-width="2.5"/>
        <circle cx="-14" cy="0" r="2" fill="#fff" opacity=".5"/>
      </g>`);
  },

  loquat: () => svg(leafyTree(
    SPOTS.slice(0, 7).map(([x, y]) =>
      [[0, 0], [6, 2], [2, 7], [-5, 4]].map(([dx, dy]) => round("#f29a1f", 3.6)([x + dx, y + dy])).join("")).join(""),
    { dark: "#2a5f22", mid: "#45902c", light: "#86c24e" }
  ) + `
    <g transform="translate(176 132)">
      <circle cx="-10" cy="2" r="10" fill="#f29a1f"/>
      <circle cx="10" cy="0" r="10" fill="#f6b04a"/>
      <ellipse cx="10" cy="0" rx="4" ry="5" fill="#7a4a22"/>
    </g>`),

  tamarind: () => svg(leafyTree(
    SPOTS.slice(0, 8).map(([x, y]) =>
      `<path d="M${x} ${y - 4} q 5 9 1 20" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round" fill="none"/>`).join(""),
    { dark: "#2f6b22", mid: "#5aa034", light: "#9ccf57" }
  ) + `
    <g transform="translate(150 124)">
      <path d="M4 16 C14 6 30 4 44 10" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M36 26 C42 22 50 22 58 26" stroke="#6b3e1c" stroke-width="10" stroke-linecap="round" fill="none"/>
      <circle cx="42" cy="26" r="3" fill="#3a2010"/><circle cx="50" cy="24" r="3" fill="#3a2010"/>
    </g>`),

  starfruit: () => svg(leafyTree(
    SPOTS.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="8" fill="#f2d02a"/><line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" stroke="#c9a012" stroke-width="1.2"/>`).join(""),
    { dark: "#2f6b22", mid: "#4f9a2f", light: "#a0d05a" }
  ) + `
    <g transform="translate(178 128)">
      <ellipse cx="-14" cy="8" rx="9" ry="15" fill="#f2d02a" transform="rotate(-60 -14 8)"/>
      ${star(10, 2, 16, 7, "#f7dc3c", "#c9a012")}
    </g>`),

  pitaya: () => {
    const stems = ["M92 150 C78 112 112 92 92 50", "M110 150 C124 114 88 94 112 44", "M100 150 C102 120 98 104 130 82"];
    const fruit = ([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="10" fill="#e0367a"/>
      <path d="M${x - 8} ${y - 2} l-4 -4 M${x + 8} ${y - 2} l4 -4 M${x} ${y - 10} l0 -5" stroke="#7cbd4a" stroke-width="2.4" stroke-linecap="round"/>`;
    const flower = [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="72" cy="44" rx="4" ry="11" fill="#fff" stroke="#e6e2c8" transform="rotate(${a} 72 54)"/>`).join("");
    return svg(`${ground(44)}
      ${stems.map((d) => `<path d="${d}" stroke="#3f8a3a" stroke-width="14" stroke-linecap="round" fill="none"/>`).join("")}
      ${stems.map((d) => `<path d="${d}" stroke="#6fb24f" stroke-width="3" stroke-linecap="round" fill="none"/>`).join("")}
      ${flower}<circle cx="72" cy="54" r="4" fill="#f2d02a"/>
      ${[[92, 42], [114, 36], [134, 78]].map(fruit).join("")}
      <g transform="translate(176 132)">
        <circle r="17" fill="#e0367a"/><circle r="13" fill="#fbf6f2"/>
        ${[[-6, -4], [0, -7], [6, -3], [-3, 3], [4, 5], [-8, 4], [8, 2], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#1d1a14"/>`).join("")}
      </g>`);
  },
  sugarcane: () => {
    // A clump of jointed purple-green canes with long arching leaves, plus cut pieces at the lower right.
    const canes = [[78, 150, 70, 40], [94, 150, 92, 26], [110, 150, 114, 32], [126, 150, 134, 46]];
    const cane = ([x1, y1, x2, y2]) => {
      const joints = [0.2, 0.4, 0.6, 0.8].map((f) => {
        const x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
        return `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" stroke="#3d2340" stroke-width="2.2" stroke-linecap="round"/>`;
      }).join("");
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a3f6e" stroke-width="9" stroke-linecap="round"/>
        <line x1="${x1 - 2}" y1="${y1}" x2="${x2 - 2}" y2="${y2}" stroke="#a6619a" stroke-width="2.5" stroke-linecap="round"/>${joints}`;
    };
    const leaf = (d) => `<path d="${d}" stroke="#3f8a2f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="${d}" stroke="#8cc84b" stroke-width="1.4" stroke-linecap="round" fill="none"/>`;
    const leaves = [
      "M70 42 C52 30 36 40 26 62", "M70 42 C60 22 74 10 88 8", "M92 28 C80 12 62 12 50 20",
      "M92 28 C104 10 124 8 138 16", "M114 34 C130 18 156 22 170 42", "M114 34 C110 18 100 10 92 8",
      "M134 48 C150 40 172 50 180 72", "M78 96 C60 90 46 100 40 116", "M118 90 C136 84 152 94 160 110",
    ];
    return svg(`${ground(56)}
      ${canes.map(cane).join("")}
      ${leaves.map(leaf).join("")}
      <g transform="translate(176 136)">
        <rect x="-22" y="-9" width="30" height="11" rx="2" fill="#7a3f6e" transform="rotate(-12)"/>
        <line x1="-8" y1="-9" x2="-8" y2="2" stroke="#3d2340" stroke-width="2" transform="rotate(-12)"/>
        <rect x="-4" y="2" width="28" height="11" rx="2" fill="#7a3f6e"/>
        <rect x="18" y="2" width="6" height="11" rx="1" fill="#efe6b8"/>
        <line x1="8" y1="2" x2="8" y2="13" stroke="#3d2340" stroke-width="2"/>
      </g>`);
  },
};

// Palm frond for the jungle edges of the hero.
export function frond(cls) {
  const leaflets = [];
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const x = 20 + t * 230;
    const y = 200 - Math.sin(t * Math.PI * 0.9) * 120 - t * 40;
    const len = 70 - t * 40;
    const shade = i % 2 ? "#2f7a26" : "#24611f";
    leaflets.push(
      `<path d="M${x} ${y} q ${-len * 0.3} ${-len * 0.6} ${-len * 0.1} ${-len}" stroke="${shade}" stroke-width="9" stroke-linecap="round" fill="none"/>`,
      `<path d="M${x} ${y} q ${len * 0.5} ${len * 0.2} ${len * 0.9} ${len * 0.7}" stroke="${shade}" stroke-width="9" stroke-linecap="round" fill="none"/>`
    );
  }
  return `<svg class="${cls}" viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M10 210 C80 120 160 90 260 40" stroke="#3a5f1c" stroke-width="5" fill="none"/>${leaflets.join("")}</svg>`;
}

// A whole fruit and a cut half, for the variety cards on a detail page.
// Bell outline centred on (cx, cy): narrow at the stem, wide with a dimpled base.
const bellPath = (cx, cy, w, h) =>
  `M${cx} ${cy - h} C${cx + w * 0.35} ${cy - h} ${cx + w * 1.05} ${cy - h * 0.15} ${cx + w} ${cy + h * 0.7}` +
  ` Q${cx + w * 0.5} ${cy + h * 1.15} ${cx} ${cy + h * 0.85} Q${cx - w * 0.5} ${cy + h * 1.15} ${cx - w} ${cy + h * 0.7}` +
  ` C${cx - w * 1.05} ${cy - h * 0.15} ${cx - w * 0.35} ${cy - h} ${cx} ${cy - h} Z`;

function bellFruit({ skin, flesh, seeds }) {
  return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <ellipse cx="80" cy="100" rx="64" ry="5" fill="#000" opacity=".12"/>
    <path d="${bellPath(48, 58, 27, 32)}" fill="${skin}" stroke="#00000030" stroke-width="1.5"/>
    <ellipse cx="38" cy="54" rx="5" ry="11" fill="#fff" opacity=".3"/>
    <path d="M48 26 q1 -8 -3 -12" stroke="#6b4a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M48 23 c8 -10 20 -8 24 -4 c-8 6 -18 8 -24 4z" fill="#4f9a2f"/>
    <path d="${bellPath(113, 58, 27, 32)}" fill="${skin}" stroke="#00000030" stroke-width="1.5"/>
    <path d="${bellPath(113, 59, 23, 28)}" fill="${flesh}"/>
    <ellipse cx="113" cy="62" rx="7" ry="14" fill="${seeds}"/>
    <path d="M113 34 V50" stroke="${seeds}" stroke-width="2"/>
  </svg>`;
}

// Mango: a whole fruit with an optional blush, and a halved fruit showing the flat pit.
function mangoFruit({ skin, flesh, seeds, blush }) {
  return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <ellipse cx="80" cy="100" rx="64" ry="5" fill="#000" opacity=".12"/>
    <g transform="rotate(-25 48 60)">
      <path d="M48 26 C70 26 76 56 70 78 C64 98 34 98 28 80 C22 62 30 26 48 26 Z" fill="${skin}" stroke="#00000026" stroke-width="1.5"/>
      ${blush ? `<ellipse cx="57" cy="47" rx="8" ry="12" fill="${blush}" opacity=".5"/>` : ""}
      <ellipse cx="38" cy="56" rx="5" ry="12" fill="#fff" opacity=".3"/>
    </g>
    <path d="M40 30 q-2 -8 2 -13" stroke="#6b4a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M42 18 c10 -8 22 -4 24 1 c-9 5 -19 5 -24 -1z" fill="#4f9a2f"/>
    <g transform="rotate(-25 114 58)">
      <path d="M114 24 C136 24 142 54 136 76 C130 96 100 96 94 78 C88 60 96 24 114 24 Z" fill="${skin}" stroke="#00000026" stroke-width="1.5"/>
      <path d="M114 28 C132 28 137 55 132 74 C127 91 102 91 97 76 C92 60 99 28 114 28 Z" fill="${flesh}"/>
      <ellipse cx="114" cy="58" rx="9" ry="20" fill="${seeds}" stroke="#00000020" stroke-width="1"/>
    </g>
  </svg>`;
}

// Sugar cane: a jointed striped stalk piece and a cut end showing the fibrous inside.
function caneFruit({ skin, flesh, seeds, stripe }) {
  const joint = (x) => `<rect x="${x - 2}" y="34" width="4" height="52" rx="2" fill="#f1e6c4"/>`;
  const seg = (x, w) => `<rect x="${x}" y="36" width="${w}" height="48" rx="14" fill="${skin}"/>
    <path d="M${x + 6} 46 h${w - 12} M${x + 4} 60 h${w - 8} M${x + 6} 74 h${w - 12}" stroke="${stripe}" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  const fibers = [];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    fibers.push(`<circle cx="${(126 + 11 * Math.cos(a)).toFixed(1)}" cy="${(60 + 11 * Math.sin(a)).toFixed(1)}" r="1.3" fill="${seeds}"/>`);
  }
  return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <ellipse cx="80" cy="100" rx="64" ry="5" fill="#000" opacity=".12"/>
    ${seg(10, 44)}${seg(52, 44)}${joint(53)}
    <ellipse cx="126" cy="60" rx="22" ry="24" fill="${skin}"/>
    <ellipse cx="126" cy="60" rx="18" ry="20" fill="${flesh}"/>
    ${fibers.join("")}
  </svg>`;
}

export function fruitArt({ skin, flesh, seeds, shape = "round", blush, stripe }) {
  if (shape === "cane") return caneFruit({ skin, flesh, seeds, stripe });
  if (shape === "bell") return bellFruit({ skin, flesh, seeds });
  if (shape === "mango") return mangoFruit({ skin, flesh, seeds, blush });
  const ry = shape === "oval" ? 30 : 26;
  const seedDots = [];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    const r = k % 2 ? 9 : 13;
    seedDots.push(`<circle cx="${(112 + r * Math.cos(a)).toFixed(1)}" cy="${(58 + r * Math.sin(a) * (ry / 26)).toFixed(1)}" r="1.8" fill="${seeds}" stroke="#00000022" stroke-width=".5"/>`);
  }
  return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <ellipse cx="80" cy="100" rx="64" ry="5" fill="#000" opacity=".12"/>
    <ellipse cx="50" cy="60" rx="26" ry="${ry}" fill="${skin}"/>
    <ellipse cx="42" cy="${60 - ry / 2.5}" rx="6" ry="9" fill="#fff" opacity=".3"/>
    <path d="M50 ${60 - ry} q2 -8 -2 -12" stroke="#6b4a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M50 ${56 - ry} c8 -10 20 -8 24 -4 c-8 6 -18 8 -24 4z" fill="#4f9a2f"/>
    <ellipse cx="112" cy="58" rx="27" ry="${ry + 1}" fill="${skin}"/>
    <ellipse cx="112" cy="58" rx="23" ry="${ry - 3}" fill="${flesh}"/>
    <ellipse cx="112" cy="58" rx="16" ry="${ry - 10}" fill="${flesh}" stroke="#00000014" stroke-width="1"/>
    ${seedDots.join("")}
  </svg>`;
}
