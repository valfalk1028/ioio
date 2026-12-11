(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const content = window.TFP_CONTENT || {};

  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    const links = [
      ["PROJECTS", "projects.html"],
      ["CONTESTS", "contests.html"],
      ["VIDEO WORKS", "works.html"],
      ["NEWS", "news.html"],
      ["BLOG", "blog.html"]
    ];
    const current = location.pathname.split("/").pop() || "index.html";
    host.innerHTML = `
      <header class="header">
        <a class="brand" href="index.html" aria-label="TEYVAT FILM PROJECT ホーム">
          <span class="brand-main">TEYVAT FILM</span>
          <span class="brand-sub">PROJECT</span>
        </a>
        <button class="menu-toggle" aria-label="メニューを開く" aria-expanded="false"><span></span><span></span></button>
        <nav class="nav" aria-label="メインナビゲーション">
          ${links.map(([label, href]) => `<a class="${current === href ? "is-current" : ""}" href="${href}">${label}</a>`).join("")}
        </nav>
      </header>`;
    const button = $(".menu-toggle", host);
    button?.addEventListener("click", () => {
      const open = host.classList.toggle("nav-open");
      button.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    host.innerHTML = `
      <footer class="footer">
        <div class="footer-inner">
          <div><div class="brand-main">TEYVAT FILM</div><div class="brand-sub">PROJECT</div></div>
          <p>映像で紡ぐ、テイワットの物語。</p>
          <div class="footer-links"><a href="projects.html">PROJECTS</a><a href="contests.html">CONTESTS</a><a href="news.html">NEWS</a><a href="blog.html">BLOG</a></div>
          <small>Fan-made project. Not affiliated with HoYoverse.</small>
        </div>
      </footer>`;
  }

  function renderList(selector, items, template) {
    const host = $(selector);
    if (host && items) host.innerHTML = items.map(template).join("");
  }

  function initCarousel() {
    const host = $(".hero-slides");
    if (!host) return;
    const slides = content.slides || [];
    if (!slides.length) return;
    host.innerHTML = slides.map((slide, i) => `
      <div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${slide.image}')">
        <span class="sr-only">${slide.alt || ""}</span>
      </div>`).join("");
    let active = 0;
    const dots = $(".hero-dots");
    if (dots) dots.innerHTML = slides.map((_, i) => `<button aria-label="スライド ${i + 1}" class="${i === 0 ? "active" : ""}" data-slide="${i}"></button>`).join("");
    const go = (index) => {
      const nodes = $$(".hero-slide", host);
      active = (index + slides.length) % slides.length;
      nodes.forEach((node, i) => node.classList.toggle("active", i === active));
      $$(".hero-dots button").forEach((node, i) => node.classList.toggle("active", i === active));
    };
    $$(".hero-dots button").forEach(button => button.addEventListener("click", () => go(Number(button.dataset.slide))));
    $(".hero-prev")?.addEventListener("click", () => go(active - 1));
    $(".hero-next")?.addEventListener("click", () => go(active + 1));
    if (slides.length > 1) window.setInterval(() => go(active + 1), 6500);
  }

  function initHome() {
    renderList("#event-list", content.events, item => `
      <a class="event-row" href="${item.href || "contests.html"}">
        <span class="eyebrow">${item.status || "EVENT"}</span>
        <span class="event-copy"><strong>${item.title}</strong><small>${item.description || ""}</small></span>
        <span class="arrow">↗</span>
      </a>`);
    renderList("#news-list", content.news, item => `
      <a class="news-row" href="${item.href || "news.html"}"><time>${item.date || ""}</time><span class="eyebrow">${item.category || "NEWS"}</span><strong>${item.title}</strong><span class="arrow">↗</span></a>`);
    renderList("#project-list", content.projects, item => `
      <article class="feature-card"><img src="${item.image}" alt="" loading="lazy"><div class="feature-card-copy"><span class="eyebrow">PROJECT</span><h3>${item.title}</h3><p>${item.subtitle || item.description || ""}</p><a class="text-link" href="projects.html">VIEW PROJECT <span>↗</span></a></div></article>`);
    initCarousel();
  }

  function initPageContent() {
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "projects") renderList("#project-list", content.projects, item => `
      <article class="feature-card"><img src="${item.image}" alt="" loading="lazy"><div class="feature-card-copy"><span class="eyebrow">PROJECT</span><h3>${item.title}</h3><p>${item.description || item.subtitle || ""}</p></div></article>`);
    if (page === "works") renderList("#video-list", content.videos, item => `
      <article class="work-card"><div class="work-thumb">${item.thumbnail ? `<img src="${item.thumbnail}" alt="" loading="lazy">` : `<span>VIDEO WORK</span>`}</div><div class="work-copy"><span class="eyebrow">${item.category || "VIDEO"}</span><h3>${item.title}</h3><p>${item.description || ""}</p>${item.youtube_url ? `<a class="text-link" href="${item.youtube_url}" target="_blank" rel="noopener">WATCH VIDEO ↗</a>` : ""}</div></article>`);
  }

  renderHeader();
  renderFooter();
  initPageContent();
})();
