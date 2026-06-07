/**
 * Excel Master - Utility Functions
 */
const ExcelMaster = window.ExcelMaster || {};

ExcelMaster.storage = {
  get(key, fallback = null) {
    try {
      const val = localStorage.getItem(`em_${key}`);
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(`em_${key}`, JSON.stringify(value));
  },
};

ExcelMaster.progress = {
  get() {
    return ExcelMaster.storage.get("progress", {});
  },
  markComplete(pageId, lessonId) {
    const progress = this.get();
    if (!progress[pageId]) progress[pageId] = [];
    if (!progress[pageId].includes(lessonId)) {
      progress[pageId].push(lessonId);
      ExcelMaster.storage.set("progress", progress);
    }
    ExcelMaster.progress.updateUI();
  },
  getPercent(pageId, totalLessons) {
    const completed = (this.get()[pageId] || []).length;
    return totalLessons ? Math.round((completed / totalLessons) * 100) : 0;
  },
  updateUI() {
    document.querySelectorAll("[data-progress-page]").forEach((el) => {
      const page = el.dataset.progressPage;
      const total = parseInt(el.dataset.progressTotal, 10);
      const pct = this.getPercent(page, total);
      el.style.setProperty("--progress", `${pct}%`);
      el.dataset.value = `${pct}%`;
    });
  },
};

ExcelMaster.bookmarks = {
  get() {
    return ExcelMaster.storage.get("bookmarks", []);
  },
  toggle(id, title, page) {
    let bookmarks = this.get();
    const idx = bookmarks.findIndex((b) => b.id === id);
    if (idx >= 0) {
      bookmarks.splice(idx, 1);
      ExcelMaster.toast("북마크가 해제되었습니다");
    } else {
      bookmarks.push({ id, title, page, date: Date.now() });
      ExcelMaster.toast("북마크에 추가되었습니다", "success");
    }
    ExcelMaster.storage.set("bookmarks", bookmarks);
    this.updateUI();
    return idx < 0;
  },
  isBookmarked(id) {
    return this.get().some((b) => b.id === id);
  },
  updateUI() {
    document.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
      const id = btn.dataset.bookmarkId;
      btn.classList.toggle("is-bookmarked", this.isBookmarked(id));
      btn.innerHTML = this.isBookmarked(id) ? "★" : "☆";
    });
  },
};

ExcelMaster.recent = {
  add(page, title) {
    let recent = ExcelMaster.storage.get("recent", []);
    recent = recent.filter((r) => r.page !== page || r.title !== title);
    recent.unshift({ page, title, date: Date.now() });
    recent = recent.slice(0, 5);
    ExcelMaster.storage.set("recent", recent);
    this.updateUI();
  },
  updateUI() {
    const container = document.getElementById("recent-list");
    if (!container) return;
    const recent = ExcelMaster.storage.get("recent", []);
    if (!recent.length) {
      container.innerHTML = '<p style="font-size:13px;color:var(--color-text-muted)">아직 학습 기록이 없습니다</p>';
      return;
    }
    container.innerHTML = recent
      .map(
        (r) =>
          `<a href="${r.page}" class="recent-list__item"><span>📖</span>${r.title}</a>`
      )
      .join("");
  },
};

ExcelMaster.toast = (message, type = "") => {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = `toast${type ? ` toast--${type}` : ""} is-visible`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
};

ExcelMaster.getBasePath = () => {
  const path = window.location.pathname;
  return path.includes("/pages/") ? ".." : ".";
};

ExcelMaster.searchData = [
  /* 기초 */
  { title: "엑셀 화면 구성 이해", page: "pages/beginner.html#lm-interface",    section: "기초" },
  { title: "셀 이동 방법",         page: "pages/beginner.html#lm-navigation",   section: "기초" },
  { title: "데이터 입력",          page: "pages/beginner.html#lm-data-entry",   section: "기초" },
  { title: "자동 채우기",          page: "pages/beginner.html#lm-autofill",     section: "기초" },
  { title: "기본 수식 SUM AVERAGE",page: "pages/beginner.html#lm-basic-formula",section: "기초" },
  { title: "셀 서식 천단위 퍼센트",page: "pages/beginner.html#lm-format-cell", section: "기초" },
  { title: "인쇄 설정",            page: "pages/beginner.html#lm-print-setup",  section: "기초" },
  /* 중급 */
  { title: "IF 함수",              page: "pages/intermediate.html#lm-if",        section: "중급" },
  { title: "SUMIF SUMIFS",         page: "pages/intermediate.html#lm-sumif",     section: "중급" },
  { title: "COUNTIF COUNTIFS",     page: "pages/intermediate.html#lm-countif",   section: "중급" },
  { title: "텍스트 함수 LEFT RIGHT MID", page: "pages/intermediate.html#lm-text-func", section: "중급" },
  { title: "날짜 함수 TODAY DATEDIF", page: "pages/intermediate.html#lm-date-func", section: "중급" },
  { title: "조건부 서식",          page: "pages/intermediate.html#lm-conditional",section: "중급" },
  { title: "데이터 유효성 검사",   page: "pages/intermediate.html#lm-data-valid", section: "중급" },
  { title: "정렬 필터",            page: "pages/intermediate.html#lm-sort-filter",section: "중급" },
  /* 고급 */
  { title: "VLOOKUP",              page: "pages/advanced.html#lm-vlookup",       section: "고급" },
  { title: "INDEX MATCH",          page: "pages/advanced.html#lm-index-match",   section: "고급" },
  { title: "피벗 테이블",          page: "pages/advanced.html#lm-pivot",         section: "고급" },
  { title: "배열수식 SUMPRODUCT",  page: "pages/advanced.html#lm-array-formula", section: "고급" },
  { title: "IFERROR 오류처리",     page: "pages/advanced.html#lm-iferror",       section: "고급" },
  { title: "이름 정의",            page: "pages/advanced.html#lm-named-range",   section: "고급" },
  /* 실무용 */
  { title: "급여 대장",            page: "pages/practical.html#sec-salary",      section: "실무용" },
  { title: "근태 관리표",          page: "pages/practical.html#sec-attendance",  section: "실무용" },
  { title: "매출 보고서",          page: "pages/practical.html#sec-sales-report",section: "실무용" },
  { title: "예산 vs 실적 비교표",  page: "pages/practical.html#sec-budget",      section: "실무용" },
  { title: "견적서 거래명세서",    page: "pages/practical.html#sec-invoice",     section: "실무용" },
  { title: "경영 대시보드",        page: "pages/practical.html#sec-dashboard",   section: "실무용" },
  /* 단축키 */
  { title: "Ctrl+C V X 복사 붙여넣기", page: "pages/shortcuts.html#sc-quiz",  section: "단축키" },
  { title: "Ctrl+Z Y 실행취소",        page: "pages/shortcuts.html#sc-essential",section: "단축키" },
  { title: "F2 셀 편집",               page: "pages/shortcuts.html#sc-essential",section: "단축키" },
  { title: "단축키 퀴즈",              page: "pages/shortcuts.html#sc-quiz",     section: "단축키" },
];

ExcelMaster.initSearch = () => {
  const overlay = document.getElementById("search-overlay");
  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");
  const openBtn = document.getElementById("search-btn");
  const base = ExcelMaster.getBasePath();

  if (!overlay) return;

  const open = () => {
    overlay.classList.add("is-open");
    input.value = "";
    input.focus();
    results.innerHTML = "";
  };

  const close = () => overlay.classList.remove("is-open");

  openBtn?.addEventListener("click", open);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      open();
    }
  });

  input?.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.innerHTML = "";
      return;
    }
    const matches = ExcelMaster.searchData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
    results.innerHTML = matches.length
      ? matches
          .map(
            (m) =>
              `<a href="${base}/${m.page}" class="search-result"><div class="search-result__title">${m.title}</div><div class="search-result__meta">${m.section}</div></a>`
          )
          .join("")
      : '<p style="padding:20px;color:var(--color-text-muted)">검색 결과가 없습니다</p>';
  });
};

ExcelMaster.initTheme = () => {
  const saved = ExcelMaster.storage.get("theme", "light");
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    ExcelMaster.storage.set("theme", next);
  });
};

ExcelMaster.initProgressBar = () => {
  const bar = document.querySelector(".progress-bar");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
  });
};

window.ExcelMaster = ExcelMaster;
