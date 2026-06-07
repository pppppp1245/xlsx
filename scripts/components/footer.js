/**
 * Footer Component
 */
ExcelMaster.renderFooter = () => {
  const base = ExcelMaster.getBasePath();
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <a href="${base}/index.html" class="site-logo">
              <span class="site-logo__icon">X</span>
              Excel Master
            </a>
            <p>실무형 엑셀 인터랙티브 학습 플랫폼 — 클릭하고, 입력하고, 검증하세요.</p>
          </div>
          <div>
            <h4 class="site-footer__heading">학습 과정</h4>
            <a href="${base}/pages/beginner.html" class="site-footer__link">🟢 기초</a>
            <a href="${base}/pages/intermediate.html" class="site-footer__link">🟡 중급</a>
            <a href="${base}/pages/advanced.html" class="site-footer__link">🔴 고급</a>
            <a href="${base}/pages/practical.html" class="site-footer__link">⭐ 실무용</a>
            <a href="${base}/pages/shortcuts.html" class="site-footer__link">⌨️ 단축키</a>
          </div>
          <div>
            <h4 class="site-footer__heading">실무 파일</h4>
            <span class="site-footer__link">💰 급여 대장</span>
            <span class="site-footer__link">📅 근태 관리표</span>
            <span class="site-footer__link">📊 매출 보고서</span>
            <span class="site-footer__link">🎯 경영 대시보드</span>
          </div>
        </div>
        <div class="site-footer__bottom">
          <span>&copy; 2026 Excel Master</span>
          <span>Interactive Excel Learning Platform</span>
        </div>
      </div>
    </footer>
  `;
};

ExcelMaster.updateBookmarkList = () => {
  const container = document.getElementById("bookmark-list");
  if (!container) return;
  const bookmarks = ExcelMaster.bookmarks.get();
  const base = ExcelMaster.getBasePath();
  if (!bookmarks.length) {
    container.innerHTML = '<p style="font-size:13px;color:var(--color-text-muted)">저장된 북마크가 없습니다</p>';
    return;
  }
  container.innerHTML = bookmarks
    .map((b) => `<a href="${base}/${b.page}" class="recent-list__item"><span>★</span>${b.title}</a>`)
    .join("");
};
