const $ = id => document.getElementById(id);
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Language ---------- */
let lang = (() => {
  try { const s = localStorage.getItem("lang"); if (s === "en" || s === "es") return s; } catch (e) {}
  return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
})();
const T = k => UI[lang][k];
const L = v => (v && typeof v === "object") ? (v[lang] || v.en || "") : (v || "");

function applyStatic() {
  document.documentElement.lang = lang;
  document.title = T("doc_title");
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = T(el.dataset.i); });
  document.querySelectorAll("[data-ih]").forEach(el => { el.innerHTML = T(el.dataset.ih); });
  document.querySelectorAll("[data-name]").forEach(el => { el.textContent = NAME; });
  $("lang-btn").textContent = T("lang_btn");
  $("lang-btn").setAttribute("aria-label", T("lang_aria"));
  $("modal-close").setAttribute("aria-label", T("close"));
  $("fact-location").textContent = L(CONTACT.location);
  $("year").textContent = new Date().getFullYear();
}

function initStarfield() {
  const field = $("starfield");
  if (!field || field.childElementCount) return;
  const colors = ["#FFE680", "#FFF1A8", "#87CEEB", "#51d1f6"];
  for (let i = 0; i < 120; i += 1) {
    const star = document.createElement("span");
    star.className = "falling-star";
    const left = Math.random() < .68
      ? 55 + Math.random() * 65
      : Math.random() * 70 - 10;
    star.style.left = `${left}%`;
    star.style.width = `${14 + Math.random() * 26}px`;
    star.style.height = star.style.width;
    const color = colors[Math.floor(Math.random() * colors.length)];
    star.style.background = color;
    star.style.setProperty("--star-color", color);
    star.style.animationDuration = `${14 + Math.random() * 18}s`;
    star.style.animationDelay = `${-Math.random() * 24}s`;
    star.style.setProperty("--twist", `${Math.random() > .5 ? 1 : -1}`);
    field.appendChild(star);
  }
}

/* ---------- Pictures (with retro fallback box) ---------- */
function thumbHTML(src, label) {
  return `<img class="thumb" src="${esc(src)}" alt="" data-label="${esc(label)}">`;
}
function wireThumbs(root) {
  root.querySelectorAll("img.thumb").forEach(img => {
    const fallback = () => {
      const d = document.createElement("div");
      d.className = "placeholder";
      d.innerHTML = `<b>${esc(img.dataset.label)}</b><small>${esc(img.getAttribute("src"))}</small>`;
      img.replaceWith(d);
    };
    if (img.complete && img.naturalWidth === 0) fallback();
    else img.addEventListener("error", fallback, { once: true });
  });
}

const tagsHTML = tags => `<ul class="tags">${(tags || []).map(t => `<li>${esc(L(t))}</li>`).join("")}</ul>`;

/* ---------- Games ---------- */
function mediaHTML(m) {
  switch (m.type) {
    case "image":
      return `<img src="${esc(m.src)}" alt="${esc(m.alt || "")}">`;
    case "video":
      return `<video controls preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ""}><source src="${esc(m.src)}"></video>`;
    case "youtube":
      return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}" title="Video" allowfullscreen></iframe></div>`;
    case "vimeo":
      return `<div class="embed"><iframe src="https://player.vimeo.com/video/${esc(m.id)}" title="Video" allowfullscreen></iframe></div>`;
    default:
      return "";
  }
}

function cardHTML(p, i, featured = false) {
  return `
    <article class="card${featured ? " featured-card" : ""}" tabindex="0" data-index="${i}" data-project-group="${esc(p.category)}">
      ${thumbHTML(p.cover, p.title)}
      <h3>${esc(p.title)}</h3>
      ${p.jam ? `<span class="badge">${esc(T("jam_badge"))}</span>` : ""}
      <p>${esc(L(p.summary))}</p>
      ${tagsHTML(p.tags)}
      <span class="more">${esc(T("view_more"))}</span>
    </article>`;
}

function renderProjects() {
  if (!$('featured-grid')) return;
  const all = PROJECTS.map((p, i) => ({ p, i }));
  const featured = [
    ...CURSUS_PROJECTS.map((p, i) => ({ p, i })),
    ...all.filter(x => x.p.featured)
  ];
  $("featured").hidden = featured.length === 0;
  $("featured-grid").innerHTML = featured.map(x => cardHTML(x.p, x.i, true)).join("");
  $("games-grid").innerHTML = all.filter(x => x.p.category === "games").map(x => cardHTML(x.p, x.i)).join("");
  wireThumbs($("featured-grid"));
  wireThumbs($("games-grid"));
  const cursus = CURSUS_PROJECTS.map((p, i) => ({ p, i }));
  $("cursus-grid").innerHTML = cursus.map(x => cardHTML(x.p, x.i)).join("");
  wireThumbs($("cursus-grid"));
}

const modal = $("modal");
function openProject(i, group) {
  const p = group === "cursus" ? CURSUS_PROJECTS[i] : PROJECTS[i];
  $("modal-title").textContent = p.title;
  $("modal-body").innerHTML = `
    ${thumbHTML(p.cover, p.title)}
    ${p.jam ? `<p><span class="badge">${esc(T("jam_badge"))}</span></p>` : ""}
    ${tagsHTML(p.tags)}
    <p>${esc(L(p.description))}</p>
    ${p.team ? `<p><strong>${esc(T("team"))}:</strong> ${esc(p.team)}</p>` : ""}
    ${(p.links || []).length ? `<p>${p.links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join(" ")}</p>` : ""}
    <div class="media">${(p.media || []).map(mediaHTML).join("")}</div>`;
  wireThumbs($("modal-body"));
  modal.showModal();
}
function closeModal() { if (modal && modal.open) modal.close(); if ($("modal-body")) $("modal-body").innerHTML = ""; } // clearing also stops videos

document.addEventListener("click", e => {
  const card = e.target.closest(".card[data-index]");
  if (card) openProject(+card.dataset.index, card.dataset.projectGroup);
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".card[data-index]");
    if (card) { e.preventDefault(); openProject(+card.dataset.index, card.dataset.projectGroup); }
  }
});
if (modal) {
  $("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("cancel", () => { $("modal-body").innerHTML = ""; });
}

/* ---------- CV and contact ---------- */
function renderCV() {
  if (!$("exp-list")) return;
  const entry = e => `
    <div class="entry">
      <div class="when">${esc(L(e.when))}<br>${esc(L(e.place))}</div>
      <div><strong>${esc(L(e.role))}</strong><br><em>${esc(e.org)}</em><p>${esc(L(e.text))}</p></div>
    </div>`;
  $("exp-list").innerHTML = CV.experience.map(entry).join("");
  $("edu-list").innerHTML = CV.education.map(entry).join("");
  $("skills-list").innerHTML = CV.skills.map(s => `<li>${esc(L(s))}</li>`).join("");
}

function renderContact() {
  const contactHTML = `
    <li><b>${esc(T("label_email"))}:</b> <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>
    <li><b>${esc(T("label_linkedin"))}:</b> <a href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener">${esc(NAME)}</a></li>
    <li><b>${esc(T("label_github"))}:</b> <a href="${esc(CONTACT.github)}" target="_blank" rel="noopener">SpaceBoyDev</a></li>
    <li><b>${esc(T("label_itch"))}:</b> <a href="${esc(CONTACT.itch)}" target="_blank" rel="noopener">spaceboydev.itch.io</a></li>
    <li><b>${esc(T("label_location"))}:</b> ${esc(L(CONTACT.location))}</li>`;
  if ($("contact-list")) $("contact-list").innerHTML = contactHTML;
  if ($("sidebar-contact")) $("sidebar-contact").innerHTML = `
    <h3>${esc(T("contact_h"))}</h3>
    <a class="sidebar-contact-link" href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener">
      <img class="contact-icon contact-icon-linkedin" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt=""> <span>${esc(T("label_linkedin"))}</span>
    </a>
    <a class="sidebar-contact-link" href="${esc(CONTACT.github)}" target="_blank" rel="noopener">
      <img src="https://cdn.simpleicons.org/github/2271B3" alt=""> <span>${esc(T("label_github"))}</span>
    </a>
    <a class="sidebar-contact-link" href="${esc(CONTACT.itch)}" target="_blank" rel="noopener">
      <img class="contact-icon contact-icon-itch" src="https://cdn.simpleicons.org/itchdotio" alt=""> <span>${esc(T("label_itch"))}</span>
    </a>`;
}

function pdfText(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7e]/g, "");
}

function buildCVPdf() {
  const lines = [NAME, "Junior Game Programmer", "", "CONTACT", CONTACT.email, CONTACT.github, "", "EXPERIENCE"];
  CV.experience.forEach(e => lines.push(`${L(e.role)} - ${e.org}`, `${L(e.when)} | ${L(e.place)}`, L(e.text), ""));
  lines.push("EDUCATION");
  CV.education.forEach(e => lines.push(`${L(e.role)} - ${e.org}`, `${L(e.when)} | ${L(e.place)}`, L(e.text), ""));
  lines.push("SKILLS", CV.skills.map(s => L(s)).join(", "));
  const commands = ["BT", "/F1 18 Tf", "50 760 Td"];
  lines.forEach((line, i) => {
    const safe = pdfText(line).replace(/[()\\]/g, "\\$&");
    if (i) commands.push("0 -16 Td");
    commands.push(`(${safe}) Tj`);
  });
  commands.push("ET");
  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

async function downloadCV(e) {
  e.preventDefault();
  let blob;
  try {
    const response = await fetch(e.currentTarget.href);
    if (!response.ok) throw new Error("CV asset missing");
    blob = await response.blob();
  } catch (error) {
    blob = buildCVPdf();
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = e.currentTarget.download;
  link.click();
  URL.revokeObjectURL(url);
}

function initNavPosition() {
  const nav = $("site-nav");
  if (!nav) return;
  const update = () => {
    const stuck = nav.getBoundingClientRect().top <= 1;
    nav.classList.toggle("nav--cards", stuck);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ---------- Start ---------- */
function renderAll() {
  applyStatic();
  renderProjects();
  renderCV();
  renderContact();
}

$("lang-btn").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  closeModal();
  renderAll();
});

if ($("cv-download")) $("cv-download").addEventListener("click", downloadCV);
initStarfield();
renderAll();
initNavPosition();
