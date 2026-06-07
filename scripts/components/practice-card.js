/**
 * Practice Area Component
 */
ExcelMaster.createPracticeArea = (container, options = {}) => {
  const {
    title = "직접 실습해보세요",
    placeholder = "수식 또는 값을 입력하세요",
    answer,
    hint = "힌트: 다시 한번 확인해보세요",
    onSuccess,
    validateFn,
  } = options;

  const el = typeof container === "string" ? document.querySelector(container) : container;
  if (!el) return null;

  el.classList.add("practice-area");
  el.innerHTML = `
    <div class="practice-area__title">${title}</div>
    <div class="practice-area__input-wrap">
      <input type="text" class="practice-area__input" placeholder="${placeholder}">
      <button class="btn btn--primary btn--sm practice-check-btn">정답 확인</button>
    </div>
    <div class="practice-area__hint">${hint}</div>
    <div class="practice-area__success">
      <span class="check-animation">✓</span>
      정답입니다! 잘하셨어요
    </div>
  `;

  const input = el.querySelector(".practice-area__input");
  const hintEl = el.querySelector(".practice-area__hint");
  const successEl = el.querySelector(".practice-area__success");

  el.querySelector(".practice-check-btn").addEventListener("click", () => {
    const val = input.value.trim();
    let isCorrect = false;

    if (validateFn) {
      isCorrect = validateFn(val);
    } else if (Array.isArray(answer)) {
      isCorrect = answer.some((a) => a.toLowerCase() === val.toLowerCase());
    } else {
      isCorrect = val.toLowerCase() === String(answer).toLowerCase();
    }

    hintEl.classList.toggle("is-visible", !isCorrect);
    successEl.classList.toggle("is-visible", isCorrect);
    input.style.borderColor = isCorrect ? "var(--color-success)" : "var(--color-error)";

    if (isCorrect && onSuccess) onSuccess();
  });

  return { input, el };
};

ExcelMaster.createLearningCard = (options) => {
  const {
    id,
    step,
    title,
    desc,
    icon = "📊",
    page,
    bookmarkPage,
  } = options;

  const isBookmarked = ExcelMaster.bookmarks.isBookmarked(id);

  return `
    <article class="learning-card" data-aos="fade-up" id="${id}">
      <div class="learning-card__visual">
        <span class="learning-card__visual-icon">${icon}</span>
        <button class="icon-btn learning-card__bookmark" data-bookmark-id="${id}" data-bookmark-title="${title}" data-bookmark-page="${bookmarkPage || page}" aria-label="북마크">${isBookmarked ? "★" : "☆"}</button>
      </div>
      <div class="learning-card__body">
        <div class="learning-card__step">${step}</div>
        <h3 class="learning-card__title">${title}</h3>
        <p class="learning-card__desc">${desc}</p>
        <div class="learning-card__actions">
          <button class="btn btn--primary btn--sm lesson-start-btn" data-lesson-id="${id}">실습 시작</button>
          <button class="btn btn--secondary btn--sm lesson-complete-btn" data-lesson-id="${id}" data-page-id="${page}">완료 표시</button>
        </div>
      </div>
    </article>
  `;
};

ExcelMaster.initLearningCards = (pageId) => {
  document.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      ExcelMaster.bookmarks.toggle(
        btn.dataset.bookmarkId,
        btn.dataset.bookmarkTitle,
        btn.dataset.bookmarkPage
      );
    });
  });

  document.querySelectorAll(".lesson-complete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ExcelMaster.progress.markComplete(btn.dataset.pageId, btn.dataset.lessonId);
      ExcelMaster.toast("학습 완료!", "success");
    });
  });

  document.querySelectorAll(".lesson-start-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lesson = document.getElementById(btn.dataset.lessonId);
      lesson?.scrollIntoView({ behavior: "smooth", block: "start" });
      const practice = lesson?.querySelector(".practice-area__input");
      practice?.focus();
    });
  });

  ExcelMaster.bookmarks.updateUI();
  ExcelMaster.progress.updateUI();
  ExcelMaster.updateBookmarkList();
};
