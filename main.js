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
  const isCV = !!$("cv");
  document.title = T(isCV ? "doc_title_cv" : "doc_title");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = T(isCV ? "meta_cv" : "meta_home");
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = T(el.dataset.i); });
  document.querySelectorAll("[data-ih]").forEach(el => { el.innerHTML = T(el.dataset.ih); });
  document.querySelectorAll("[data-name]").forEach(el => { el.textContent = NAME; });
  $("lang-btn").textContent = T("lang_btn");
  $("lang-btn").setAttribute("aria-label", T("lang_aria"));
  $("modal-close").setAttribute("aria-label", T("close"));
  const lightboxClose = $("lightbox-close");
  if (lightboxClose) lightboxClose.setAttribute("aria-label", T("close"));
  const nav = $("site-nav");
  if (nav) nav.setAttribute("aria-label", T("nav_aria"));
  const cvLink = $("cv-download");
  if (cvLink) cvLink.setAttribute("download", `Dario-Martinez-Lopez-${lang === "en" ? "Resume" : "CV"}.pdf`);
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
      return `<img src="${esc(m.src)}" alt="${esc(m.alt || "")}" tabindex="0">`;
    case "video":
      return `<video controls preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ""}><source src="${esc(m.src)}"></video>`;
    case "youtube":
      return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}" title="${esc(T("video"))}" allowfullscreen></iframe></div>`;
    case "vimeo":
      return `<div class="embed"><iframe src="https://player.vimeo.com/video/${esc(m.id)}" title="${esc(T("video"))}" allowfullscreen></iframe></div>`;
    default:
      return "";
  }
}

function carouselHTML(items) {
  if (!items.length) return "";
  const slides = items.map(m => `<div class="carousel-slide">${mediaHTML(m)}</div>`).join("");
  const multi = items.length > 1;
  return `
    <div class="carousel" data-carousel>
      <div class="carousel-track" tabindex="0" aria-label="${esc(T("image_gallery"))}">${slides}</div>
      ${multi ? `
      <button class="carousel-btn carousel-prev" type="button" aria-label="${esc(T("prev_image"))}">‹</button>
      <button class="carousel-btn carousel-next" type="button" aria-label="${esc(T("next_image"))}">›</button>
      <span class="carousel-count" aria-hidden="true">1 / ${items.length}</span>` : ""}
    </div>`;
}

function initCarousel(root) {
  const carousel = root.querySelector("[data-carousel]");
  if (!carousel) return;
  const track = carousel.querySelector(".carousel-track");
  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");
  const counter = carousel.querySelector(".carousel-count");
  const total = track.children.length;
  if (!total) return;
  let index = 0;
  const ac = new AbortController();
  const { signal } = ac;
  const pageWidth = () => track.clientWidth || 1;
  const current = () => Math.min(Math.max(Math.round(track.scrollLeft / pageWidth()), 0), total - 1);
  const render = () => {
    if (counter) counter.textContent = `${index + 1} / ${total}`;
  };
  const go = step => {
    index = (index + step + total) % total;
    track.scrollTo({ left: index * pageWidth(), behavior: "smooth" });
    render();
  };
  if (prev) prev.addEventListener("click", () => go(-1), { signal });
  if (next) next.addEventListener("click", () => go(1), { signal });
  track.addEventListener("scroll", () => {
    window.clearTimeout(track._scrollTimer);
    track._scrollTimer = window.setTimeout(() => {
      if (!track.isConnected) return;
      index = current();
      render();
    }, 90);
  }, { passive: true, signal });
  carousel.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "Enter" || e.key === " ") {
      const img = e.target.closest("img");
      if (img) { e.preventDefault(); openLightbox(img.currentSrc || img.src, img.alt); }
    }
  }, { signal });

  let downX = null;
  track.addEventListener("pointerdown", e => { downX = e.clientX; }, { passive: true, signal });
  track.addEventListener("click", e => {
    const img = e.target.closest("img");
    if (!img) return;
    const dragged = e.detail > 0 && downX !== null && Math.abs(e.clientX - downX) > 8;
    downX = null;
    if (!dragged) openLightbox(img.currentSrc || img.src, img.alt);
  }, { signal });
  window.addEventListener("resize", () => {
    if (!track.isConnected) return;
    track.scrollTo({ left: index * pageWidth(), behavior: "auto" });
  }, { signal });
  track._carouselAbort = ac;
  render();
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
    ...CURSUS_PROJECTS.map((p, i) => ({ p, i })).filter(x => x.p.featured !== false),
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

/* ---------- Commercial games ---------- */
function workCardHTML(p) {
  return `
    <a class="card work-card" href="${esc(p.url)}" target="_blank" rel="noopener">
      ${thumbHTML(p.cover, L(p.title))}
      <h3>${esc(L(p.title))}</h3>
      <p class="work-meta">${esc(L(p.role))} · ${esc(p.studio)}</p>
      <p>${esc(L(p.description))}</p>
      ${tagsHTML(p.tags)}
      <span class="more">${esc(T("steam_link"))}</span>
    </a>`;
}

function renderWork() {
  if (!$("work-games-grid")) return;
  $("work-games-grid").innerHTML = WORK_PROJECTS.map(workCardHTML).join("");
  wireThumbs($("work-games-grid"));
}

const modal = $("modal");
const lightbox = $("lightbox");
const lightboxImg = $("lightbox-img");
function openLightbox(src, alt) {
  if (!lightbox || !lightboxImg || !src) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  if (!lightbox.open) lightbox.showModal();
}
function closeLightbox() {
  if (lightbox && lightbox.open) lightbox.close();
}
if (lightbox) {
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox || e.target === lightboxImg || e.target.closest("[data-lightbox-close]")) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && lightbox.open) {
      e.preventDefault();
      e.stopPropagation();
      closeLightbox();
    }
  });
  lightbox.addEventListener("cancel", e => {
    e.preventDefault();
    e.stopPropagation();
    closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
  });
}

function openProject(i, group) {
  const p = group === "cursus" ? CURSUS_PROJECTS[i] : PROJECTS[i];
  const media = (p.media && p.media.length) ? p.media : (p.cover ? [{ type: "image", src: p.cover, alt: p.title }] : []);
  $("modal-title").textContent = p.title;
  $("modal-body").innerHTML = `
    ${carouselHTML(media)}
    ${p.jam ? `<p><span class="badge">${esc(T("jam_badge"))}</span></p>` : ""}
    ${tagsHTML(p.tags)}
    <p>${esc(L(p.description))}</p>
    ${p.team ? `<p><strong>${esc(T("team"))}:</strong> ${esc(p.team)}</p>` : ""}
    ${(p.links || []).length ? `<p>${p.links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join(" ")}</p>` : ""}`;
  modal.showModal();
  initCarousel($("modal-body"));
}
function closeModal() {
  const track = $("modal-body") && $("modal-body").querySelector(".carousel-track");
  if (track && track._carouselAbort) track._carouselAbort.abort();
  if (modal && modal.open) modal.close();
  if ($("modal-body")) $("modal-body").innerHTML = ""; // clearing also stops videos
}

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
  modal.addEventListener("cancel", e => { e.preventDefault(); closeModal(); });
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

const MAIL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';

function renderContact() {
  const contactHTML = `
    <li><b>${esc(T("label_email"))}:</b> <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>
    <li><b>${esc(T("label_linkedin"))}:</b> <a href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener">${esc(NAME)}</a></li>
    <li><b>${esc(T("label_github"))}:</b> <a href="${esc(CONTACT.github)}" target="_blank" rel="noopener">SpaceBoyDev</a></li>
    <li><b>${esc(T("label_itch"))}:</b> <a href="${esc(CONTACT.itch)}" target="_blank" rel="noopener">spaceboydev.itch.io</a></li>
    <li><b>${esc(T("label_location"))}:</b> ${esc(L(CONTACT.location))}</li>`;
  if ($("contact-list")) $("contact-list").innerHTML = contactHTML;
  if ($("contact")) $("contact").innerHTML = `
    <h2>${esc(T("contact_h"))}</h2>
    <a class="sidebar-contact-link" href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener">
      <img class="contact-icon contact-icon-linkedin" src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt=""> <span>${esc(T("label_linkedin"))}</span>
    </a>
    <a class="sidebar-contact-link" href="${esc(CONTACT.github)}" target="_blank" rel="noopener">
      <img src="https://cdn.simpleicons.org/github/2271B3" alt=""> <span>${esc(T("label_github"))}</span>
    </a>
    <a class="sidebar-contact-link" href="${esc(CONTACT.itch)}" target="_blank" rel="noopener">
      <img class="contact-icon contact-icon-itch" src="https://cdn.simpleicons.org/itchdotio" alt=""> <span>${esc(T("label_itch"))}</span>
    </a>
    <a class="sidebar-contact-link sidebar-contact-email" href="mailto:${esc(CONTACT.email)}">
      ${MAIL_ICON}<span>${esc(CONTACT.email).replace("@", "@<wbr>")}</span>
    </a>`;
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
  renderWork();
  renderCV();
  renderContact();
}

$("lang-btn").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  closeModal();
  renderAll();
});

initStarfield();
renderAll();
initNavPosition();
