import "./styles.css";
import { TREES, ORDER_EMAIL } from "./data.js";
import { STRINGS, detectLang, applyText } from "./i18n.js";
import { ART, frond } from "./illustrations.js";

const zoneLabel = (z) => `${Math.floor(z)}${z % 1 ? "b" : "a"}`;

const grid = document.getElementById("card-grid");
const treeChoices = document.getElementById("tree-choices");
const form = document.getElementById("order-form");
const formError = document.getElementById("form-error");
const langButtons = document.querySelectorAll("[data-lang]");

const order = new Set(); // indexes of the trees ticked in the order form
let lang = detectLang();
let t = STRINGS[lang];

// Tree names and varieties in the current language.
const treeName = (tree) => (lang === "vi" ? tree.vn : tree.name);
const treeOtherName = (tree) => (lang === "vi" ? tree.name : tree.vn);
const treeVariety = (tree) => (lang === "vi" && tree.varietyVi) || tree.variety;

// Palm fronds at the edges of the hero (decoration only)
const fronds = document.createElement("div");
fronds.className = "fronds";
fronds.setAttribute("aria-hidden", "true");
fronds.innerHTML = ["f1", "f2", "f3", "f4"].map(frond).join("");
document.querySelector(".hero").prepend(fronds);

function applyStaticText() {
  applyText(lang);
  document.title = t["meta.title"];
  document.querySelector('meta[name="description"]').content = t["meta.description"];
}

function fitFor(tree) {
  return { kind: "", ...t.fitAny(zoneLabel(tree.zone)) };
}

const fitBlock = (fit) =>
  `<div class="tree-fit ${fit.kind ? "is-" + fit.kind : ""}"><span class="fit-label">${fit.label}</span>${fit.detail}</div>`;

function render() {
  grid.innerHTML = "";
  let n = 0;

  for (const tree of TREES) {
    const fit = fitFor(tree);
    const li = document.createElement("li");

    if (tree.featured) {
      n += 1;
      li.className = "card";
      li.style.setProperty("--badge", tree.badge);
      li.innerHTML = `
        <div class="card-head">
          <span class="badge" aria-hidden="true">${n}</span>
          <h3>${tree.slug
            ? `<a class="card-link" href="tree.html?t=${tree.slug}">${treeName(tree)}</a>`
            : treeName(tree)}<span class="alt">${treeOtherName(tree)}</span></h3>
          <p class="desc">${tree.desc[lang]}</p>
        </div>
        <div class="art">${tree.photo
          ? `<img src="${tree.photo}" alt="${tree.photoAlt?.[lang] ?? t.photoAlt(treeName(tree))}" loading="lazy">`
          : ART[tree.art]()}</div>
        ${fitBlock(fit)}
        ${tree.varieties ? `<span class="card-more">${t.cardMore(tree.varieties.length)}</span>` : ""}`;
      if (tree.slug) li.classList.add("has-link");
      grid.append(li);
    }
  }
}

// Checkbox for every tree in the order form.
function renderChoices() {
  treeChoices.innerHTML = TREES.map((tree, i) => `
    <label class="choice">
      <input type="checkbox" value="${i}" ${order.has(i) ? "checked" : ""}>
      <span>${treeName(tree)} <span class="choice-alt">${treeOtherName(tree)}</span></span>
    </label>`).join("");
}

function setLang(next, remember = true) {
  lang = next;
  t = STRINGS[lang];
  if (remember) localStorage.setItem("lang", lang);
  formError.textContent = "";
  applyStaticText();
  render();
  renderChoices();
}

langButtons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

treeChoices.addEventListener("change", (e) => {
  const i = Number(e.target.value);
  e.target.checked ? order.add(i) : order.delete(i);
  if (order.size) formError.textContent = "";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!order.size) {
    formError.textContent = t.errorEmpty;
    treeChoices.querySelector("input").focus();
    return;
  }
  if (!form.reportValidity()) return;
  formError.textContent = "";
  // Each tree is listed in both languages so the nursery can read every order.
  const lines = [...order].sort((a, b) => a - b).map((i) => {
    const tree = TREES[i];
    return `- ${tree.vn} / ${tree.name} (${treeVariety(tree)})`;
  });
  const body = [
    `${t.emailName}: ${form.elements.name.value}`,
    `${t.emailZip}: ${form.elements.zip.value}`,
    "",
    `${t.emailTrees}:`,
    ...lines,
  ].join("\n");
  window.location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(body)}`;
});

setLang(lang, false);
