// Detail page for one tree: tree.html?t=<slug>, listing its varieties.
import "./styles.css";
import { TREES, STATES } from "./data.js";
import { STRINGS, detectLang, applyText } from "./i18n.js";
import { frond, fruitArt } from "./illustrations.js";

const zoneLabel = (z) => `${Math.floor(z)}${z % 1 ? "b" : "a"}`;

const slug = new URLSearchParams(location.search).get("t");
const tree = TREES.find((x) => x.slug === slug && x.varieties);
const state = STATES[localStorage.getItem("state")] ? localStorage.getItem("state") : "";

const nameEl = document.getElementById("detail-name");
const introEl = document.getElementById("detail-intro");
const grid = document.getElementById("varieties");

let lang = detectLang();

// Palm fronds at the edges of the hero (decoration only)
const fronds = document.createElement("div");
fronds.className = "fronds";
fronds.setAttribute("aria-hidden", "true");
fronds.innerHTML = ["f1", "f2", "f3", "f4"].map(frond).join("");
document.querySelector(".hero").prepend(fronds);

function fitFor(zone, t) {
  const z = zoneLabel(zone);
  if (!state) return { kind: "", ...t.fitAny(z) };
  if (STATES[state] >= zone) return { kind: "outdoor", ...t.fitOutdoor(state, z) };
  return { kind: "pot", ...t.fitPot() };
}

function render() {
  const t = STRINGS[lang];
  applyText(lang);

  if (!tree) {
    document.title = "Vườn Giang";
    nameEl.textContent = t["detail.notFound"];
    introEl.textContent = "";
    grid.innerHTML = "";
    return;
  }

  const name = lang === "vi" ? tree.vn : tree.name;
  document.title = t.detailMetaTitle(name);
  nameEl.textContent = t.detailTitle(name);
  introEl.textContent = tree.intro[lang];

  grid.innerHTML = tree.varieties.map((v, i) => {
    const fit = fitFor(v.zone, t);
    const main = lang === "vi" ? v.vn : v.name;
    const alt = lang === "vi" ? v.name : v.vn;
    return `
      <li class="card" style="--badge:${tree.badge}">
        <div class="card-head">
          <span class="badge" aria-hidden="true">${i + 1}</span>
          <h2 class="variety-name">${main}${alt !== main ? `<span class="alt">${alt}</span>` : ""}</h2>
          <p class="desc">${v.desc[lang]}</p>
        </div>
        <div class="art fruit-art">${v.photo ? `<img src="${v.photo}" alt="${t.varietyPhotoAlt(main)}" loading="lazy">` : fruitArt(v.fruit)}</div>
        <dl class="facts">
          ${v.skin ? `<div><dt>${t.skin}</dt><dd>${v.skin[lang]}</dd></div>` : ""}
          <div><dt>${t.flesh}</dt><dd>${v.flesh[lang]}</dd></div>
          <div><dt>${v.sizeLabel ? v.sizeLabel[lang] : t.fruitSize}</dt><dd>${v.fruitSize[lang]}</dd></div>
        </dl>
        <div class="tree-fit ${fit.kind ? "is-" + fit.kind : ""}"><span class="fit-label">${fit.label}</span>${fit.detail}</div>
      </li>`;
  }).join("");
}

document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    render();
  })
);

render();
