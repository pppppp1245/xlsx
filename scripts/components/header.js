/**
 * Header — 5-item navigation
 */
ExcelMaster.NAV_ITEMS = [
  { href: "index.html",          label: "HOME",   id: "home" },
  { href: "pages/beginner.html", label: "기초",   id: "beginner" },
  { href: "pages/intermediate.html", label: "중급", id: "intermediate" },
  { href: "pages/advanced.html", label: "고급",   id: "advanced" },
  { href: "pages/practical.html",label: "실무용", id: "practical", badge: "NEW" },
  { href: "pages/shortcuts.html",label: "단축키", id: "shortcuts" },
];

ExcelMaster.renderHeader = (activePage = "") => {
  const base = ExcelMaster.getBasePath();
  const html = ExcelMaster.NAV_ITEMS.map((item) => {
    const active = activePage === item.id ? " is-active" : "";
    const badge  = item.badge ? `<span class="nav-badge">${item.badge}</span>` : "";
    return `<a href="${base}/${item.href}" class="site-nav__link${active}">${item.label}${badge}</a>`;
  }).join("");

  return `
    <header class="site-header" id="site-header">
      <div class="progress-bar"></div>
      <div class="container site-header__inner">
        <a href="${base}/index.html" class="site-logo">
          <span class="site-logo__icon">X</span>Excel Master
        </a>
        <nav class="site-nav" id="site-nav">${html}</nav>
        <div class="site-header__actions">
          <button class="icon-btn" id="search-btn" aria-label="검색">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button class="icon-btn" id="theme-toggle" aria-label="다크모드">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          </button>
          <button class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="메뉴">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
    </header>
    <div class="search-overlay" id="search-overlay">
      <div class="search-modal">
        <input class="search-modal__input" id="search-input" placeholder="학습 내용 검색… (Ctrl+K)" autocomplete="off">
        <div class="search-modal__results" id="search-results"></div>
      </div>
    </div>`;
};

ExcelMaster.initHeader = () => {
  const header = document.getElementById("site-header");
  window.addEventListener("scroll", () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 20));
  document.getElementById("mobile-menu-btn")?.addEventListener("click", () =>
    document.getElementById("site-nav")?.classList.toggle("is-open"));
};
