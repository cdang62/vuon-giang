import "./styles.css";
import { TREES, STATES, ORDER_EMAIL } from "./data.js";
import { STRINGS, detectLang, applyText } from "./i18n.js";
import { ART, frond } from "./illustrations.js";

const zoneLabel = (z) => `${Math.floor(z)}${z % 1 ? "b" : "a"}`;

const stateSelect = document.getElementById("state");
const tagResult = document.getElementById("tag-result");
const list = document.getElementById("tree-list");
const grid = document.getElementById("card-grid");
const chips = document.querySelectorAll(".chip");
const outdoorChip = document.querySelector('[data-filter="outdoor"]');
const treeChoices = document.getElementById("tree-choices");
const form = document.getElementById("order-form");
const formError = document.getElementById("form-error");
const langButtons = document.querySelectorAll("[data-lang]");

const order = new Set(); // indexes of the trees ticked in the order form
let filter = "all";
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

for (const state of Object.keys(STATES)) {
  stateSelect.add(new Option(state, state));
}
// Remember the visitor's state so detail pages can show what grows there.
const savedState = localStorage.getItem("state");
if (savedState && STATES[savedState]) stateSelect.value = savedState;

function applyStaticText() {
  applyText(lang);
  document.title = t["meta.title"];
  document.querySelector('meta[name="description"]').content = t["meta.description"];
}

function fitFor(tree, state) {
  const z = zoneLabel(tree.zone);
  if (!state) return { kind: "", ...t.fitAny(z) };
  if (STATES[state] >= tree.zone) return { kind: "outdoor", ...t.fitOutdoor(state, z) };
  return { kind: "pot", ...t.fitPot() };
}

const fitBlock = (fit) =>
  `<div class="tree-fit ${fit.kind ? "is-" + fit.kind : ""}"><span class="fit-label">${fit.label}</span>${fit.detail}</div>`;

function emptyNote(container, selector, state) {
  if (filter === "outdoor" && !container.querySelector(`${selector}:not([hidden])`)) {
    const el = document.createElement("li");
    el.className = "note";
    el.textContent = t.noneOutdoor(state);
    container.append(el);
  }
}

function render() {
  const state = stateSelect.value;
  grid.innerHTML = "";
  list.innerHTML = "";
  let n = 0;

  for (const tree of TREES) {
    const fit = fitFor(tree, state);
    const hidden = filter === "outdoor" && fit.kind !== "outdoor";
    const li = document.createElement("li");
    li.hidden = hidden;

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
        <div class="art">${ART[tree.art]()}</div>
        ${fitBlock(fit)}
        ${tree.varieties ? `<span class="card-more">${t.cardMore(tree.varieties.length)}</span>` : ""}`;
      if (tree.slug) li.classList.add("has-link");
      grid.append(li);
    } else {
      li.className = "tree";
      li.innerHTML = `
        <span class="swatch" style="--c:${tree.color}" aria-hidden="true"></span>
        <div class="tree-name">${treeName(tree)} <span class="vn">${treeOtherName(tree)}, ${treeVariety(tree)}</span></div>
        <div class="tree-size">${tree.size}</div>
        ${fitBlock(fit)}`;
      list.append(li);
    }
  }

  emptyNote(grid, ".card", state);
  emptyNote(list, ".tree", state);
}

function renderTag() {
  const state = stateSelect.value;
  outdoorChip.disabled = !state;
  if (!state) {
    tagResult.textContent = t["tag.default"];
    if (filter === "outdoor") setFilter("all");
    return;
  }
  const outdoor = TREES.filter((tree) => STATES[state] >= tree.zone).length;
  tagResult.innerHTML =
    outdoor === TREES.length ? t.tagAll(TREES.length, state)
    : outdoor ? t.tagSome(outdoor, TREES.length, state)
    : t.tagNone(TREES.length, state);
}

function setFilter(value) {
  filter = value;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === value)));
  render();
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
  renderTag();
  render();
  renderChoices();
}

langButtons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
stateSelect.addEventListener("change", () => {
  localStorage.setItem("state", stateSelect.value);
  renderTag();
  render();
});
chips.forEach((c) => c.addEventListener("click", () => setFilter(c.dataset.filter)));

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
    `${t.emailZip}: ${form.elements.zip.value}${stateSelect.value ? ` (${stateSelect.value})` : ""}`,
    "",
    `${t.emailTrees}:`,
    ...lines,
  ].join("\n");
  window.location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(body)}`;
});

setLang(lang, false);
