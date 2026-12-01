const grid = document.getElementById("project-grid");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

document.getElementById("year").textContent = new Date().getFullYear();

const esc = (s = "") =>
  s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function mediaHTML(m) {
  switch (m.type) {
    case "image":
      return `<img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy">`;
    case "video":
      return `<video controls preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ""}><source src="${esc(m.src)}"></video>`;
    case "youtube":
      return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}" title="Video" allowfullscreen loading="lazy"></iframe></div>`;
    case "vimeo":
      return `<div class="embed"><iframe src="https://player.vimeo.com/video/${esc(m.id)}" title="Video" allowfullscreen loading="lazy"></iframe></div>`;
    default:
      return "";
  }
}

function cardHTML(p, i) {
  return `
    <article class="card" tabindex="0" data-index="${i}">
      ${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}
      <div class="card-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="tags">${(p.tags || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </article>`;
}

function openProject(i) {
  const p = PROJECTS[i];
  modalBody.innerHTML = `
    <h2>${esc(p.title)}</h2>
    <ul class="tags">${(p.tags || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    ${p.description.split("\n\n").map(t => `<p>${esc(t)}</p>`).join("")}
    ${(p.links || []).length ? `<p>${p.links.map(l => `<a class="button" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" ")}</p>` : ""}
    <div class="media">${(p.media || []).map(mediaHTML).join("")}</div>`;
  modal.showModal();
}

function render() {
  const featured = PROJECTS.map((p, i) => ({ p, i })).filter(x => x.p.featured);
  const others = PROJECTS.map((p, i) => ({ p, i })).filter(x => !x.p.featured);

  grid.innerHTML = featured.map(x => cardHTML(x.p, x.i)).join("");

  if (others.length) {
    const more = document.createElement("div");
    more.innerHTML = `<h3 class="more-title">More projects</h3><div class="grid">${others.map(x => cardHTML(x.p, x.i)).join("")}</div>`;
    grid.after(more);
    more.addEventListener("click", onCardClick);
    more.addEventListener("keydown", onCardKey);
  }
}

function onCardClick(e) {
  const card = e.target.closest(".card");
  if (card) openProject(+card.dataset.index);
}
function onCardKey(e) {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".card");
    if (card) { e.preventDefault(); openProject(+card.dataset.index); }
  }
}

grid.addEventListener("click", onCardClick);
grid.addEventListener("keydown", onCardKey);

function closeModal() { modal.close(); modalBody.innerHTML = ""; } // clearing stops playing videos
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
modal.addEventListener("cancel", () => { modalBody.innerHTML = ""; });

render();
