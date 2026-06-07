/**
 * Learning Module v2 — 설명 → 예시 → 실습 → 검증
 * Features: 3-attempt limit, locked/highlight cells, show-answer
 */
ExcelMaster.createLearningModule = (container, config) => {
  const el = typeof container === "string"
    ? document.querySelector(container) : container;
  if (!el) return null;

  const {
    id, pageId, title, context = "", explain, example,
    practiceTitle = "직접 실습해보세요",
    hint = "힌트: 다시 한번 확인해보세요",
    answer = null,
    showAnswerAfter = 3,
    excelOptions = null,
    excelMount = null,
    onVerify, onNext,
  } = config;

  let attempts = 0;
  let solved   = false;
  let practiceExcel = null;
  let exampleExcel  = null;

  el.className = "learning-module";
  el.id = id;
  el.innerHTML = `
    <div class="lm-header">
      <div class="lm-step-flow">
        <button class="lm-step is-active" data-step="explain">① 개념</button>
        <button class="lm-step" data-step="example">② 예시</button>
        <button class="lm-step" data-step="practice">③ 실습</button>
      </div>
      <h2 class="lm-title">${title}</h2>
      ${context ? `<p class="lm-context">💼 ${context}</p>` : ""}
    </div>
    <!-- ① 개념 -->
    <div class="lm-panel is-active" data-panel="explain">
      <div class="lm-explain">${explain}</div>
      <button class="btn btn--primary btn--sm lm-next-btn" data-next="example">예시 보기 →</button>
    </div>
    <!-- ② 예시 -->
    <div class="lm-panel" data-panel="example">
      <div class="lm-example">${example}</div>
      <div id="${id}-excel" class="lm-excel-mount"></div>
      <button class="btn btn--primary btn--sm lm-next-btn" data-next="practice">직접 실습 →</button>
    </div>
    <!-- ③ 실습 -->
    <div class="lm-panel" data-panel="practice">
      <p class="lm-practice-title">✏️ ${practiceTitle}</p>
      <div id="${id}-practice-excel" class="lm-excel-mount"></div>
      <div class="lm-verify-area">
        <button class="btn btn--primary lm-verify-btn">✅ 확인하기</button>
        <button class="btn btn--secondary lm-hint-btn">💡 힌트</button>
        <button class="btn btn--ghost lm-answer-btn" hidden>정답 보기</button>
      </div>
      <div class="lm-attempts-badge" hidden></div>
      <div class="lm-feedback" aria-live="polite"></div>
      <div class="lm-hint-text" hidden>${hint}</div>
      <div class="lm-success" hidden>
        <span class="check-animation">✓</span>
        <strong>정확합니다! 다음 단계로</strong>
        <button class="btn btn--primary btn--sm lm-next-mod-btn">다음 모듈 →</button>
      </div>
    </div>`;

  /* ── step nav ── */
  const panels = el.querySelectorAll(".lm-panel");
  const steps  = el.querySelectorAll(".lm-step");

  const goTo = (name) => {
    panels.forEach(p => p.classList.toggle("is-active", p.dataset.panel === name));
    steps.forEach(s => s.classList.toggle("is-active", s.dataset.step === name));
  };

  steps.forEach(s => s.addEventListener("click", () => {
    const target = s.dataset.step;
    if (target === "practice") {
      bootPractice();
    }
    goTo(target);
  }));

  el.querySelectorAll(".lm-next-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      if (btn.dataset.next === "practice") bootPractice();
      goTo(btn.dataset.next);
    }));

  /* ── boot example excel ── */
  if (excelOptions) {
    const mountEl = el.querySelector(`#${id}-excel`);
    if (mountEl) {
      exampleExcel = new VirtualExcelEngine(mountEl, {
        ...excelOptions,
        title: excelOptions.title || `${id}-example.xlsx`,
      });
      excelMount?.(exampleExcel, "example");
    }
  }

  /* ── boot practice excel (lazy) ── */
  function bootPractice() {
    if (practiceExcel) return;
    const mountEl = el.querySelector(`#${id}-practice-excel`);
    if (!mountEl || !excelOptions) return;
    practiceExcel = new VirtualExcelEngine(mountEl, {
      ...excelOptions,
      title: excelOptions.title || `${id}-practice.xlsx`,
    });
    excelMount?.(practiceExcel, "practice");
    /* highlight cells */
    (excelOptions.highlight || []).forEach(ref =>
      practiceExcel.cells[ref]?.classList.add("ve-highlight"));
    /* lock cells */
    (excelOptions.locked || []).forEach(ref => {
      if (practiceExcel.cells[ref]) {
        practiceExcel.cells[ref].readOnly = true;
        practiceExcel.cells[ref].classList.add("ve-locked");
      }
    });
  }

  /* ── hint ── */
  el.querySelector(".lm-hint-btn").addEventListener("click", () => {
    el.querySelector(".lm-hint-text").hidden = false;
  });

  /* ── verify ── */
  el.querySelector(".lm-verify-btn").addEventListener("click", () => {
    if (solved) return;
    attempts++;

    const sheet = practiceExcel || exampleExcel;
    const result = onVerify?.(sheet, el) ?? { success: false, message: "확인 오류" };
    const feedbackEl = el.querySelector(".lm-feedback");
    const attemptsEl = el.querySelector(".lm-attempts-badge");

    if (result.success) {
      solved = true;
      feedbackEl.innerHTML = "";
      el.querySelector(".lm-success").hidden = false;
      el.querySelector(".lm-verify-area").hidden = true;
      el.querySelector(".lm-hint-text").hidden = true;
      ExcelMaster.progress?.markComplete(pageId, id);
      ExcelMaster.toast("학습 완료! 🎉", "success");

      /* update step indicator */
      const practiceStep = el.querySelector('[data-step="practice"]');
      if (practiceStep) practiceStep.classList.add("is-done");
      updatePageProgress();
    } else {
      feedbackEl.innerHTML =
        `<div class="lm-feedback--err">❌ ${result.message || "다시 시도해보세요"}</div>`;
      el.querySelector(".lm-hint-text").hidden = false;

      if (attempts >= showAnswerAfter) {
        el.querySelector(".lm-answer-btn").hidden = false;
        attemptsEl.hidden = false;
        attemptsEl.textContent = `${attempts}회 시도 — 정답 보기 버튼이 활성화되었습니다`;
      } else {
        attemptsEl.hidden = false;
        attemptsEl.textContent = `${attempts}/${showAnswerAfter}회 시도`;
      }
    }
  });

  /* ── show answer ── */
  el.querySelector(".lm-answer-btn").addEventListener("click", () => {
    if (!answer) return;
    const sheet = practiceExcel || exampleExcel;
    if (sheet && typeof answer === "object") {
      Object.entries(answer).forEach(([ref, val]) => {
        sheet.setRaw(ref, val);
        sheet.commitCell(ref);
        sheet.cells[ref]?.classList.add("is-correct");
      });
    }
    el.querySelector(".lm-feedback").innerHTML =
      `<div class="lm-feedback--info">📖 정답이 표시되었습니다. 다시 도전해보세요!</div>`;
  });

  /* ── next module ── */
  el.querySelector(".lm-next-mod-btn")?.addEventListener("click", () => {
    onNext?.();
    const next = el.nextElementSibling;
    next?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function updatePageProgress() {
    const progressEl = document.getElementById(`${pageId}-progress`);
    if (!progressEl) return;
    const prog = ExcelMaster.progress.get()[pageId] || [];
    const total = parseInt(progressEl.dataset.total, 10);
    const pct   = total ? Math.round(prog.length / total * 100) : 0;
    progressEl.style.width = `${pct}%`;
    const label = document.getElementById(`${pageId}-progress-label`);
    if (label) label.textContent = `${prog.length}/${total} 완료`;
  }

  return {
    el,
    goTo,
    getExcel: () => practiceExcel || exampleExcel,
    isComplete: () => solved,
  };
};
