/* ============================================================
   ADMIN PANEL LOGIC
   Loads current data (localStorage override, or default data.js),
   renders editable forms, auto-saves to localStorage, and exports
   an updated data.js file for the user to commit to GitHub.
   ============================================================ */

const STORAGE_KEY = "portfolioDataOverride";
let state = loadState();
let saveTimeout = null;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Could not parse saved data, falling back to defaults.", e);
  }
  return JSON.parse(JSON.stringify(PORTFOLIO_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const indicator = document.getElementById("save-indicator");
  indicator.textContent = "✓ Saved locally";
  indicator.classList.add("show");
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => indicator.classList.remove("show"), 1400);
}

function el(tag, opts = {}) {
  const node = document.createElement(tag);
  if (opts.class) node.className = opts.class;
  if (opts.text) node.textContent = opts.text;
  if (opts.attrs) for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
  return node;
}

function field(labelText, inputEl, full = false) {
  const wrap = el("div", { class: "field" + (full ? " full" : "") });
  wrap.appendChild(el("label", { text: labelText }));
  wrap.appendChild(inputEl);
  return wrap;
}

function textInput(value, onChange, type = "text") {
  const input = el("input", { attrs: { type } });
  input.value = value || "";
  input.addEventListener("input", () => { onChange(input.value); saveState(); });
  return input;
}

function textArea(value, onChange) {
  const ta = el("textarea");
  ta.value = value || "";
  ta.addEventListener("input", () => { onChange(ta.value); saveState(); });
  return ta;
}

/* ============================================================
   PROFILE (scalar fields)
   ============================================================ */
function renderProfile() {
  const wrap = document.getElementById("form-profile");
  wrap.innerHTML = "";
  const p = state.profile;

  wrap.appendChild(field("Full name", textInput(p.name, v => p.name = v)));
  wrap.appendChild(field("Title / headline", textInput(p.title, v => p.title = v)));
  wrap.appendChild(field("Subtitle", textInput(p.subtitle, v => p.subtitle = v), true));
  wrap.appendChild(field("Location", textInput(p.location, v => p.location = v)));
  wrap.appendChild(field("Availability status", textInput(p.availability, v => p.availability = v)));
  wrap.appendChild(field("Email", textInput(p.email, v => p.email = v, "email")));
  wrap.appendChild(field("Photo URL (optional)", textInput(p.photo, v => p.photo = v, "url")));
  wrap.appendChild(field("Résumé/CV URL (optional)", textInput(p.resumeUrl, v => p.resumeUrl = v, "url"), true));

  // Phones — simple string list
  const phoneField = el("div", { class: "field full" });
  phoneField.appendChild(el("label", { text: "Phone numbers" }));
  const phoneList = el("div", { class: "sublist" });
  (p.phones || []).forEach((phone, i) => {
    const row = el("div", { class: "simple-list-row" });
    row.appendChild(textInput(phone, v => p.phones[i] = v, "tel"));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { p.phones.splice(i, 1); saveState(); renderProfile(); });
    row.appendChild(rm);
    phoneList.appendChild(row);
  });
  phoneField.appendChild(phoneList);
  const addPhone = el("button", { class: "add-sub-btn", text: "+ Add phone number" });
  addPhone.addEventListener("click", () => { p.phones = p.phones || []; p.phones.push(""); saveState(); renderProfile(); });
  phoneField.appendChild(addPhone);
  wrap.appendChild(phoneField);
}

/* ============================================================
   ABOUT (scalar textareas)
   ============================================================ */
function renderAbout() {
  const wrap = document.getElementById("form-about");
  wrap.innerHTML = "";
  const a = state.about;
  wrap.appendChild(field("Career objective", textArea(a.objective, v => a.objective = v), true));
  wrap.appendChild(field("Career summary", textArea(a.summary, v => a.summary = v), true));
}

/* ============================================================
   GENERIC REPEATER for arrays of simple strings
   ============================================================ */
function renderSimpleListRepeater(containerId, arrKey) {
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = "";
  const arr = state[arrKey] || [];
  arr.forEach((val, i) => {
    const row = el("div", { class: "simple-list-row" });
    row.appendChild(textInput(val, v => arr[i] = v));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { arr.splice(i, 1); saveState(); renderSimpleListRepeater(containerId, arrKey); });
    row.appendChild(rm);
    wrap.appendChild(row);
  });
}

/* ============================================================
   SOCIALS  [{label, url}]
   ============================================================ */
function renderSocials() {
  const wrap = document.getElementById("list-socials");
  wrap.innerHTML = "";
  state.socials.forEach((s, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Link ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { state.socials.splice(i, 1); saveState(); renderSocials(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Label", textInput(s.label, v => s.label = v)));
    grid.appendChild(field("URL", textInput(s.url, v => s.url = v, "url")));
    item.appendChild(grid);
    wrap.appendChild(item);
  });
}

/* ============================================================
   SKILLS  [{category, items: [string]}]
   ============================================================ */
function renderSkills() {
  const wrap = document.getElementById("list-skills");
  wrap.innerHTML = "";
  state.skills.forEach((group, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Category ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove category" });
    rm.addEventListener("click", () => { state.skills.splice(i, 1); saveState(); renderSkills(); });
    head.appendChild(rm);
    item.appendChild(head);

    item.appendChild(field("Category name", textInput(group.category, v => group.category = v), true));

    const listWrap = el("div", { class: "field full" });
    listWrap.appendChild(el("label", { text: "Skills in this category" }));
    const sub = el("div", { class: "sublist" });
    group.items.forEach((skill, j) => {
      const row = el("div", { class: "simple-list-row" });
      row.appendChild(textInput(skill, v => group.items[j] = v));
      const rmSkill = el("button", { class: "btn-remove", text: "Remove" });
      rmSkill.addEventListener("click", () => { group.items.splice(j, 1); saveState(); renderSkills(); });
      row.appendChild(rmSkill);
      sub.appendChild(row);
    });
    listWrap.appendChild(sub);
    const addSkill = el("button", { class: "add-sub-btn", text: "+ Add skill" });
    addSkill.addEventListener("click", () => { group.items.push(""); saveState(); renderSkills(); });
    listWrap.appendChild(addSkill);
    item.appendChild(listWrap);

    wrap.appendChild(item);
  });
}

/* ============================================================
   EXPERIENCE  [{role, company, location, start, end, highlights:[string]}]
   ============================================================ */
function renderExperience() {
  const wrap = document.getElementById("list-experience");
  wrap.innerHTML = "";
  state.experience.forEach((job, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Role ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove role" });
    rm.addEventListener("click", () => { state.experience.splice(i, 1); saveState(); renderExperience(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Role / position", textInput(job.role, v => job.role = v)));
    grid.appendChild(field("Company", textInput(job.company, v => job.company = v)));
    grid.appendChild(field("Location", textInput(job.location, v => job.location = v)));
    grid.appendChild(field("Start date", textInput(job.start, v => job.start = v)));
    grid.appendChild(field("End date (or 'Present')", textInput(job.end, v => job.end = v)));
    item.appendChild(grid);

    const listWrap = el("div", { class: "field full" });
    listWrap.appendChild(el("label", { text: "Highlights / responsibilities" }));
    const sub = el("div", { class: "sublist" });
    job.highlights.forEach((h, j) => {
      const row = el("div", { class: "simple-list-row" });
      row.appendChild(textInput(h, v => job.highlights[j] = v));
      const rmH = el("button", { class: "btn-remove", text: "Remove" });
      rmH.addEventListener("click", () => { job.highlights.splice(j, 1); saveState(); renderExperience(); });
      row.appendChild(rmH);
      sub.appendChild(row);
    });
    listWrap.appendChild(sub);
    const addH = el("button", { class: "add-sub-btn", text: "+ Add highlight" });
    addH.addEventListener("click", () => { job.highlights.push(""); saveState(); renderExperience(); });
    listWrap.appendChild(addH);
    item.appendChild(listWrap);

    wrap.appendChild(item);
  });
}

/* ============================================================
   EDUCATION  [{degree, institute, result, year}]
   ============================================================ */
function renderEducation() {
  const wrap = document.getElementById("list-education");
  wrap.innerHTML = "";
  state.education.forEach((e, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Entry ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { state.education.splice(i, 1); saveState(); renderEducation(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Degree / exam title", textInput(e.degree, v => e.degree = v), true));
    grid.appendChild(field("Institute", textInput(e.institute, v => e.institute = v)));
    grid.appendChild(field("Result", textInput(e.result, v => e.result = v)));
    grid.appendChild(field("Year", textInput(e.year, v => e.year = v)));
    item.appendChild(grid);
    wrap.appendChild(item);
  });
}

/* ============================================================
   TRAINING  [{title, institute, year}]
   ============================================================ */
function renderTraining() {
  const wrap = document.getElementById("list-training");
  wrap.innerHTML = "";
  state.training.forEach((t, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Entry ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { state.training.splice(i, 1); saveState(); renderTraining(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Title", textInput(t.title, v => t.title = v), true));
    grid.appendChild(field("Institute", textInput(t.institute, v => t.institute = v)));
    grid.appendChild(field("Year", textInput(t.year, v => t.year = v)));
    item.appendChild(grid);
    wrap.appendChild(item);
  });
}

/* ============================================================
   PROJECTS  [{title, description, tags:[string as comma list], url, image}]
   ============================================================ */
function renderProjects() {
  const wrap = document.getElementById("list-projects");
  wrap.innerHTML = "";
  state.projects.forEach((p, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Project ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { state.projects.splice(i, 1); saveState(); renderProjects(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Title", textInput(p.title, v => p.title = v), true));
    grid.appendChild(field("Description", textArea(p.description, v => p.description = v), true));
    grid.appendChild(field("Tags (comma-separated)", textInput((p.tags || []).join(", "), v => p.tags = v.split(",").map(s => s.trim()).filter(Boolean))));
    grid.appendChild(field("Project URL", textInput(p.url, v => p.url = v, "url")));
    grid.appendChild(field("Image URL (optional)", textInput(p.image, v => p.image = v, "url")));
    item.appendChild(grid);
    wrap.appendChild(item);
  });
}

/* ============================================================
   LANGUAGES  [{name, level}]
   ============================================================ */
function renderLanguages() {
  const wrap = document.getElementById("list-languages");
  wrap.innerHTML = "";
  state.languages.forEach((l, i) => {
    const item = el("div", { class: "repeater-item" });
    const head = el("div", { class: "repeater-item-head" });
    head.appendChild(el("span", { class: "idx", text: `Language ${i + 1}` }));
    const rm = el("button", { class: "btn-remove", text: "Remove" });
    rm.addEventListener("click", () => { state.languages.splice(i, 1); saveState(); renderLanguages(); });
    head.appendChild(rm);
    item.appendChild(head);

    const grid = el("div", { class: "form-grid" });
    grid.appendChild(field("Language", textInput(l.name, v => l.name = v)));
    grid.appendChild(field("Proficiency", textInput(l.level, v => l.level = v)));
    item.appendChild(grid);
    wrap.appendChild(item);
  });
}

/* ============================================================
   WIRING: add buttons, export, import, reset
   ============================================================ */
function newEmpty(kind) {
  switch (kind) {
    case "socials": return { label: "", url: "" };
    case "skills": return { category: "", items: [""] };
    case "experience": return { role: "", company: "", location: "", start: "", end: "", highlights: [""] };
    case "education": return { degree: "", institute: "", result: "", year: "" };
    case "training": return { title: "", institute: "", year: "" };
    case "projects": return { title: "", description: "", tags: [], url: "", image: "" };
    case "languages": return { name: "", level: "" };
    case "interests": return "";
    default: return {};
  }
}

const rendererByKind = {
  socials: renderSocials,
  skills: renderSkills,
  experience: renderExperience,
  education: renderEducation,
  training: renderTraining,
  projects: renderProjects,
  languages: renderLanguages,
  interests: () => renderSimpleListRepeater("list-interests", "interests"),
};

function renderAll() {
  renderProfile();
  renderAbout();
  renderSocials();
  renderSkills();
  renderExperience();
  renderEducation();
  renderTraining();
  renderProjects();
  renderLanguages();
  renderSimpleListRepeater("list-interests", "interests");
}

document.querySelectorAll("[data-add]").forEach(btn => {
  btn.addEventListener("click", () => {
    const kind = btn.getAttribute("data-add");
    state[kind] = state[kind] || [];
    state[kind].push(newEmpty(kind));
    saveState();
    rendererByKind[kind]();
  });
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (!confirm("Reset all fields to the original data.js defaults? This clears your local edits.")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(PORTFOLIO_DATA));
  renderAll();
});

document.getElementById("btn-export").addEventListener("click", () => {
  const fileContents = `/* ============================================================
   PORTFOLIO DATA
   Generated by admin.html on ${new Date().toISOString()}
   Replace your project's js/data.js with this file, then commit
   and push to publish these changes on GitHub Pages.
   ============================================================ */

const PORTFOLIO_DATA = ${JSON.stringify(state, null, 2)};

if (typeof module !== "undefined") {
  module.exports = PORTFOLIO_DATA;
}
`;
  const blob = new Blob([fileContents], { type: "text/javascript" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.js";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

document.getElementById("btn-import").addEventListener("click", () => {
  document.getElementById("file-import").click();
});
document.getElementById("file-import").addEventListener("change", (evt) => {
  const file = evt.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = imported;
      saveState();
      renderAll();
      alert("Data imported successfully.");
    } catch (e) {
      alert("Could not parse that file as JSON. Make sure it's a valid exported data file.");
    }
  };
  reader.readAsText(file);
  evt.target.value = "";
});

renderAll();
