/* ============================================================
   RENDER PORTFOLIO FROM DATA
   Looks for a locally-saved override (written by admin.html) first,
   and falls back to the PORTFOLIO_DATA object from data.js.
   ============================================================ */

function loadData() {
  try {
    const saved = localStorage.getItem("portfolioDataOverride");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Could not read saved override, using default data.js", e);
  }
  return PORTFOLIO_DATA;
}

function el(tag, opts = {}) {
  const node = document.createElement(tag);
  if (opts.class) node.className = opts.class;
  if (opts.text) node.textContent = opts.text;
  if (opts.html) node.innerHTML = opts.html;
  if (opts.attrs) {
    for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
  }
  return node;
}

function render() {
  const data = loadData();
  const { profile, socials, about, skills, experience, education, training, projects, languages, interests } = data;

  document.title = data.meta?.siteTitle || `${profile.name} — Portfolio`;

  // Hero
  document.getElementById("p-name").textContent = profile.name;
  document.getElementById("p-title").textContent = profile.title;
  document.getElementById("p-subtitle").textContent = profile.subtitle;

  if (profile.resumeUrl) {
    const resumeBtn = document.getElementById("p-resume");
    resumeBtn.href = profile.resumeUrl;
    resumeBtn.style.display = "inline-flex";
  }

  // Avatar / ledger card
  const avatarWrap = document.getElementById("p-avatar-wrap");
  const card = el("div", { class: "ledger-card" });

  if (profile.photo) {
    card.appendChild(el("img", { class: "avatar-photo", attrs: { src: profile.photo, alt: profile.name } }));
  } else {
    const initials = profile.name.split(" ").map(w => w[0]).slice(0, 2).join("");
    card.appendChild(el("div", { class: "avatar-placeholder", text: initials }));
  }

  const dl = el("dl");
  dl.style.margin = "0";
  const rows = [
    ["Location", profile.location],
    ["Status", profile.availability],
    ["Email", profile.email, `mailto:${profile.email}`],
  ];
  (profile.phones || []).forEach((p, i) => rows.push([i === 0 ? "Phone" : "", p]));

  rows.forEach(([label, value, href]) => {
    if (!value) return;
    const row = el("div", { class: "ledger-row" });
    const dt = el("dt", { text: label || "" });
    const dd = el("dd");
    if (href) {
      const a = el("a", { text: value, attrs: { href } });
      dd.appendChild(a);
    } else {
      dd.textContent = value;
    }
    row.appendChild(dt);
    row.appendChild(dd);
    dl.appendChild(row);
  });
  card.appendChild(dl);
  avatarWrap.appendChild(card);

  // About
  document.getElementById("p-objective").textContent = about.objective;
  document.getElementById("p-summary").textContent = about.summary;

  // Skills
  const skillsWrap = document.getElementById("p-skills");
  skills.forEach(group => {
    const card = el("div", { class: "skill-card" });
    card.appendChild(el("h3", { text: group.category }));
    const ul = el("ul", { class: "skill-list" });
    group.items.forEach(item => ul.appendChild(el("li", { text: item })));
    card.appendChild(ul);
    skillsWrap.appendChild(card);
  });

  // Experience
  const expWrap = document.getElementById("p-experience");
  experience.forEach((job, i) => {
    const entry = el("div", { class: "ledger-entry" });
    const head = el("div", { class: "ledger-entry-head" });
    head.appendChild(el("div", { class: "entry-no", text: `NO. ${String(i + 1).padStart(2, "0")}` }));

    const roleCompany = el("div", { class: "entry-role-company" });
    roleCompany.appendChild(el("h3", { text: job.role }));
    roleCompany.appendChild(el("div", { class: "company", text: job.company }));
    head.appendChild(roleCompany);

    const dates = el("div", { class: "entry-dates" });
    dates.appendChild(document.createTextNode(`${job.start} — ${job.end}`));
    dates.appendChild(el("span", { class: "loc", text: job.location }));
    head.appendChild(dates);

    entry.appendChild(head);

    const body = el("div", { class: "ledger-entry-body" });
    const ul = el("ul");
    (job.highlights || []).forEach(h => ul.appendChild(el("li", { text: h })));
    body.appendChild(ul);
    entry.appendChild(body);

    expWrap.appendChild(entry);
  });

  // Education
  const eduWrap = document.getElementById("p-education");
  education.forEach(e => {
    const item = el("div", { class: "edu-item" });
    item.appendChild(el("h4", { text: e.degree }));
    const meta = el("div", { class: "meta" });
    meta.appendChild(el("span", { text: e.institute }));
    if (e.result) meta.appendChild(el("span", { text: `Result: ${e.result}` }));
    if (e.year) meta.appendChild(el("span", { text: e.year }));
    item.appendChild(meta);
    eduWrap.appendChild(item);
  });

  // Training
  const trainWrap = document.getElementById("p-training");
  (training || []).forEach(t => {
    const li = el("li");
    li.appendChild(el("span", { class: "t-title", text: t.title }));
    li.appendChild(el("span", { class: "t-meta", text: [t.institute, t.year].filter(Boolean).join(" · ") }));
    trainWrap.appendChild(li);
  });

  // Projects
  const projWrap = document.getElementById("p-projects");
  projects.forEach(p => {
    const card = el("div", { class: "project-card" });
    card.appendChild(el("h3", { text: p.title }));
    card.appendChild(el("p", { text: p.description }));
    if (p.tags && p.tags.length) {
      const tagRow = el("div", { class: "tag-row" });
      p.tags.forEach(t => tagRow.appendChild(el("span", { class: "tag", text: t })));
      card.appendChild(tagRow);
    }
    if (p.url) {
      card.appendChild(el("a", { class: "project-link", text: "View project →", attrs: { href: p.url, target: "_blank", rel: "noopener" } }));
    }
    projWrap.appendChild(card);
  });

  // Languages
  const langWrap = document.getElementById("p-languages");
  languages.forEach(l => {
    const li = el("li");
    li.appendChild(el("span", { text: l.name }));
    li.appendChild(el("span", { class: "level", text: l.level }));
    langWrap.appendChild(li);
  });

  // Interests
  const intWrap = document.getElementById("p-interests");
  (interests || []).forEach(i => intWrap.appendChild(el("span", { class: "pill", text: i })));

  // Contact links
  const contactLinks = document.getElementById("p-contact-links");
  if (profile.email) contactLinks.appendChild(el("a", { text: profile.email, attrs: { href: `mailto:${profile.email}` } }));
  if (profile.phones && profile.phones[0]) contactLinks.appendChild(el("a", { text: profile.phones[0], attrs: { href: `tel:${profile.phones[0]}` } }));
  (socials || []).forEach(s => contactLinks.appendChild(el("a", { text: s.label, attrs: { href: s.url, target: "_blank", rel: "noopener" } })));

  // Footer
  document.getElementById("p-footer").textContent = `© ${new Date().getFullYear()} ${profile.name}. Built with HTML, CSS & JavaScript.`;
}

document.addEventListener("DOMContentLoaded", render);
