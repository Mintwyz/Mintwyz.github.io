/* ==========================================================================
   Yuzhe Wang (Mintwyz.github.io) — Bilingual Minimalist Renderer & Controls
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const state = {
    lang: "en",
    theme: "light",
    pubFilter: "all",
    ossView: "arch" // "arch" | "ui"
  };

  const ICONS = {
    email: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    cv: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    quote: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>'
  };

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : ""), obj);
  }

  function initPreferences() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const savedLang = localStorage.getItem("mintwyz_lang");
    if (urlLang === "zh" || urlLang === "en") {
      state.lang = urlLang;
    } else if (savedLang === "zh" || savedLang === "en") {
      state.lang = savedLang;
    } else {
      state.lang = "en";
    }

    const urlTheme = params.get("theme");
    const savedTheme = localStorage.getItem("mintwyz_theme");
    if (urlTheme === "dark" || urlTheme === "light") {
      state.theme = urlTheme;
    } else if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      state.theme = "dark";
    }
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("mintwyz_theme", state.theme);
  }

  function renderStaticI18n() {
    const t = DATA.ui[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = state.lang === "zh" ? "王宇哲 (Yuzhe Wang) · 中国科学技术大学" : "Yuzhe Wang (王宇哲) · USTC";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(t, el.getAttribute("data-i18n"));
      if (val) el.textContent = val;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    document.getElementById("nav-brand").textContent = DATA.profile.name[state.lang];
    document.getElementById("footer-copy").textContent = t.footer.copy;
  }

  function renderHero() {
    const p = DATA.profile;
    const t = DATA.ui[state.lang];
    document.getElementById("hero-name").textContent = p.name[state.lang];
    document.getElementById("hero-alt-name").textContent = p.altName[state.lang];
    document.getElementById("hero-affiliation").innerHTML = p.affiliation[state.lang];

    document.getElementById("hero-bio").innerHTML = p.bio[state.lang]
      .map((para) => `<p>${para}</p>`)
      .join("");

    document.getElementById("interest-tags").innerHTML = p.interests[state.lang]
      .map((tag) => `<span class="interest-tag">${tag}</span>`)
      .join("");

    document.getElementById("profile-links").innerHTML = [
      `<a class="profile-link primary" href="${p.cvUrl}" target="_blank" rel="noopener">${ICONS.cv}<span>${t.buttons.cv}</span></a>`,
      `<a class="profile-link" href="${p.scholar}" target="_blank" rel="noopener">${ICONS.scholar}<span>${t.buttons.scholar}</span></a>`,
      `<a class="profile-link" href="mailto:${p.email}">${ICONS.email}<span>${p.email}</span></a>`,
      `<a class="profile-link" href="${p.github}" target="_blank" rel="noopener">${ICONS.github}<span>${t.buttons.github}</span></a>`,
      `<a class="profile-link" href="${p.openrse}" target="_blank" rel="noopener">${ICONS.link}<span>${t.buttons.openrse}</span></a>`
    ].join("");
  }

  function renderNews() {
    document.getElementById("news-list").innerHTML = DATA.news
      .map(
        (item) =>
          `<li class="news-item"><span class="news-date">[${item.date}]</span><span class="news-content">${item[state.lang]}</span></li>`
      )
      .join("");
  }

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        const suffix = a.suffix ? `<sup>${a.suffix}</sup>` : "";
        return a.me ? `<span class="me">${a.name}</span>${suffix}` : `${a.name}${suffix}`;
      })
      .join(", ");
  }

  function renderPubFilters() {
    const t = DATA.ui[state.lang];
    const counts = {
      all: DATA.publications.length,
      posttrain: DATA.publications.filter((p) => p.categories.includes("posttrain")).length,
      multimodal: DATA.publications.filter((p) => p.categories.includes("multimodal")).length
    };
    const keys = ["all", "posttrain", "multimodal"];
    document.getElementById("pub-legend").innerHTML = t.pubLegend;
    document.getElementById("pub-filters").innerHTML = keys
      .map(
        (key) =>
          `<button type="button" class="filter-btn ${state.pubFilter === key ? "active" : ""}" data-filter="${key}" role="tab" aria-selected="${state.pubFilter === key}">${t.filters[key]} (${counts[key]})</button>`
      )
      .join("");
  }

  function renderPublications() {
    const t = DATA.ui[state.lang];
    const filtered =
      state.pubFilter === "all"
        ? DATA.publications
        : DATA.publications.filter((p) => p.categories.includes(state.pubFilter));

    document.getElementById("pub-list").innerHTML = filtered
      .map((pub) => {
        const badges = [
          `<span class="badge badge-venue">${pub.venue}</span>`,
          pub.coFirst ? `<span class="badge badge-cofirst">${t.badges.coFirst}</span>` : ""
        ]
          .filter(Boolean)
          .join("");

        const linkBtns = pub.links
          .map((lk) => {
            const label = t.buttons[lk.type] || lk.type;
            const icon = lk.type === "code" ? ICONS.github : ICONS.link;
            return `<a class="action-chip" href="${lk.url}" target="_blank" rel="noopener">${icon}<span>${label}</span></a>`;
          })
          .join("");

        const bibBtn = `<button type="button" class="action-chip" data-bib-toggle="${pub.id}">${ICONS.quote}<span>${t.buttons.bibtex}</span></button>`;

        return `
          <article class="pub-card ${pub.featured ? "featured" : ""}" id="pub-${pub.id}">
            <button type="button" class="pub-thumb-btn" data-zoom-src="${pub.image}" data-zoom-caption="${escapeAttr(pub.caption[state.lang])}" aria-label="${escapeAttr(pub.title)}">
              <img src="${pub.image}" alt="${escapeAttr(pub.title)}" loading="lazy">
              <span class="pub-zoom-hint">${t.buttons.zoom}</span>
            </button>
            <div class="pub-body">
              <div class="pub-badges">${badges}</div>
              <h3 class="pub-title">${pub.title}</h3>
              <p class="pub-authors">${formatAuthors(pub.authors)}</p>
              <p class="pub-summary">${pub.summary[state.lang]}</p>
              <div class="pub-actions">${linkBtns}${bibBtn}</div>
              <div class="bibtex-panel" id="bib-${pub.id}">
                <div class="bibtex-bar">
                  <span>BibTeX</span>
                  <button type="button" class="copy-btn" data-bib-copy="${pub.id}">${t.buttons.copy}</button>
                </div>
                <pre><code>${escapeHtml(pub.bibtex)}</code></pre>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderOpenSource() {
    const oss = DATA.openSource;
    const t = DATA.ui[state.lang];
    const imgSrc =
      state.ossView === "arch"
        ? oss.images.arch
        : oss.images.workbench[state.lang][state.theme];
    const isDarkNative = state.ossView === "ui" && state.theme === "dark";
    const imgCaption =
      state.ossView === "arch"
        ? `${oss.name} — ${t.buttons.archView}`
        : `${oss.name} — ${t.buttons.uiView}`;

    const linkHtml = oss.links
      .map((lk) => {
        const icon = lk.type === "github" ? ICONS.github : ICONS.link;
        return `<a class="action-chip" href="${lk.url}" target="_blank" rel="noopener">${icon}<span>${t.buttons[lk.type]}</span></a>`;
      })
      .join("");

    document.getElementById("oss-container").innerHTML = `
      <article class="oss-card">
        <div class="oss-top">
          <div class="oss-title-group">
            <h3>${oss.name}</h3>
            <p class="oss-subtitle">${oss.subtitle[state.lang]}</p>
          </div>
          <span class="badge badge-neutral">${oss.role[state.lang]}</span>
        </div>
        <p class="oss-desc">${oss.description[state.lang]}</p>
        <div class="oss-metrics">
          ${oss.metrics[state.lang].map((m) => `<span class="metric-pill">${m}</span>`).join("")}
        </div>
        <div class="oss-visual-controls">
          <div class="oss-tabs" role="tablist">
            <button type="button" class="filter-btn ${state.ossView === "arch" ? "active" : ""}" data-oss-view="arch">${t.buttons.archView}</button>
            <button type="button" class="filter-btn ${state.ossView === "ui" ? "active" : ""}" data-oss-view="ui">${t.buttons.uiView}</button>
          </div>
          <div class="pub-actions">${linkHtml}</div>
        </div>
        <div class="oss-visual-frame ${isDarkNative ? "dark-native" : ""}" data-zoom-src="${imgSrc}" data-zoom-caption="${escapeAttr(imgCaption)}" role="button" tabindex="0" aria-label="${escapeAttr(imgCaption)}">
          <img src="${imgSrc}" alt="${escapeAttr(imgCaption)}" loading="lazy">
        </div>
      </article>
    `;
  }

  function renderExperience() {
    document.getElementById("experience-list").innerHTML = DATA.experience
      .map(
        (item) => `
        <article class="timeline-item">
          <div class="timeline-period">${item.period[state.lang]}</div>
          <div>
            <h3 class="timeline-title">${item.title[state.lang]}</h3>
            <p class="timeline-org">${item.org[state.lang]}</p>
            <p class="timeline-detail">${item.detail[state.lang]}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderHonors() {
    const t = DATA.ui[state.lang];
    document.getElementById("honors-grid").innerHTML = `
      <div class="sub-block">
        <h3>${t.honorsCols.awards}</h3>
        <ul class="clean-list">
          ${DATA.honors.awards[state.lang].map((x) => `<li>${x}</li>`).join("")}
        </ul>
      </div>
      <div class="sub-block">
        <h3>${t.honorsCols.teaching}</h3>
        <ul class="clean-list">
          ${DATA.honors.teaching[state.lang].map((x) => `<li>${x}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderAll() {
    renderStaticI18n();
    renderHero();
    renderNews();
    renderPubFilters();
    renderPublications();
    renderOpenSource();
    renderExperience();
    renderHonors();
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-img").alt = caption || "";
    document.getElementById("lightbox-caption").textContent = caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  function bindEvents() {
    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          localStorage.setItem("mintwyz_lang", state.lang);
          renderAll();
        }
      });
    });

    // Theme switch
    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
      renderOpenSource();
    });

    // Delegated clicks for filters, BibTeX, OpenRSE view switcher, Lightbox
    document.addEventListener("click", (e) => {
      const filterBtn = e.target.closest("[data-filter]");
      if (filterBtn) {
        state.pubFilter = filterBtn.getAttribute("data-filter");
        renderPubFilters();
        renderPublications();
        return;
      }

      const ossBtn = e.target.closest("[data-oss-view]");
      if (ossBtn) {
        state.ossView = ossBtn.getAttribute("data-oss-view");
        renderOpenSource();
        return;
      }

      const bibToggle = e.target.closest("[data-bib-toggle]");
      if (bibToggle) {
        const id = bibToggle.getAttribute("data-bib-toggle");
        const panel = document.getElementById(`bib-${id}`);
        if (panel) {
          const isOpen = panel.classList.toggle("open");
          bibToggle.classList.toggle("is-open", isOpen);
        }
        return;
      }

      const bibCopy = e.target.closest("[data-bib-copy]");
      if (bibCopy) {
        const id = bibCopy.getAttribute("data-bib-copy");
        const pub = DATA.publications.find((p) => p.id === id);
        if (pub && navigator.clipboard) {
          navigator.clipboard.writeText(pub.bibtex).then(() => {
            const t = DATA.ui[state.lang].buttons;
            bibCopy.textContent = t.copied;
            setTimeout(() => {
              bibCopy.textContent = t.copy;
            }, 1600);
          });
        }
        return;
      }

      const zoomTarget = e.target.closest("[data-zoom-src]");
      if (zoomTarget) {
        openLightbox(
          zoomTarget.getAttribute("data-zoom-src"),
          zoomTarget.getAttribute("data-zoom-caption")
        );
      }
    });

    // Lightbox close handlers
    document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  initPreferences();
  renderAll();
  bindEvents();
})();
