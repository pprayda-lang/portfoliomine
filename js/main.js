// ============================================================
// ПОЛИНА · ПОРТФОЛИО — Интерактив и анимации
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initRevealAnimations();
  initProjects();
  initModal();
});

// 1. Navbar background on scroll
function initNavbarScroll() {
  const nav = document.getElementById("navbar");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// 2. Scroll Reveal + sequential skill dots animation
function initRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Animate dots inside tools card
          if (entry.target.classList.contains("tools-card")) {
            animateSkillDots(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function animateSkillDots(container) {
  const rows = container.querySelectorAll(".tool-row");
  rows.forEach((row, rIdx) => {
    const level = parseInt(row.dataset.level || "4", 10);
    const dots = row.querySelectorAll(".dot");
    dots.forEach((dot, dIdx) => {
      if (dIdx < level) {
        setTimeout(() => {
          dot.classList.add("filled");
          dot.style.transform = "scale(1.2)";
          setTimeout(() => (dot.style.transform = "scale(1)"), 220);
        }, rIdx * 90 + dIdx * 70);
      }
    });
  });
}

// 3. Projects Rendering & Filtering
let activeFilter = "all";

function initProjects() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
  renderProjects();
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" onclick="openProjectModal('${p.id}')">
        <div class="project-thumb">
          ${
            p.image
              ? `<img src="${p.image}" alt="${p.title}" />`
              : `<div class="thumb-placeholder">
                   <div class="thumb-placeholder-code">[ ${p.categoryLabel.toUpperCase()} ]</div>
                   <div>Место для обложки проекта</div>
                 </div>`
          }
          ${p.video ? `<span class="project-video-badge">▶ Видео</span>` : ""}
          <span class="project-status-badge">${p.status}</span>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>[ ${p.categoryLabel} ]</span>
            <span>${p.year}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.subtitle}</p>
          <div class="project-tools">
            ${p.tools.map((t) => `<span class="project-tool">${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// 4. Project Preview Modal
function initModal() {
  const overlay = document.getElementById("project-modal");
  document.getElementById("modal-close").addEventListener("click", closeProjectModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("modal-content").innerHTML = `
    <span class="section-label">[ ${p.categoryLabel} · ${p.year} ]</span>
    <h3 style="font-family:var(--font-display);font-size:24px;font-weight:900;text-transform:uppercase;margin-bottom:6px;">${p.title}</h3>
    <p style="font-family:var(--font-mono);font-size:13px;color:var(--muted);margin-bottom:16px;">${p.subtitle}</p>
    ${
      p.video
        ? `<div class="modal-image-wrap"><video id="modal-video" src="${p.video}" ${p.image ? `poster="${p.image}"` : ""} controls playsinline autoplay loop class="modal-video"></video></div>`
        : p.image
          ? `<div class="modal-image-wrap"><img src="${p.image}" alt="${p.title}" class="modal-image" /></div>`
          : ""
    }
    <p style="font-size:15.5px;line-height:1.65;margin-bottom:20px;">${p.description}</p>
    <div class="project-tools" style="margin-bottom:${p.link && p.link !== "#" ? "22px" : "4px"};">
      ${p.tools.map((t) => `<span class="project-tool">${t}</span>`).join("")}
    </div>
    ${
      p.link && p.link !== "#"
        ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Открыть проект ↗</a>`
        : ""
    }
  `;
  document.getElementById("project-modal").classList.add("open");
}

function closeProjectModal() {
  const vid = document.getElementById("modal-video");
  if (vid) {
    vid.pause();
    vid.currentTime = 0;
  }
  document.getElementById("project-modal").classList.remove("open");
}
