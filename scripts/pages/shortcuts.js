/**
 * shortcuts.js — 단축키 암기 트레이너
 */
ExcelMaster.SHORTCUT_DATA = [
  /* essential */
  { keys:"Ctrl+C",  func:"복사",                  cat:"essential", importance:3 },
  { keys:"Ctrl+V",  func:"붙여넣기",              cat:"essential", importance:3 },
  { keys:"Ctrl+X",  func:"잘라내기",              cat:"essential", importance:3 },
  { keys:"Ctrl+Z",  func:"실행 취소",             cat:"essential", importance:3 },
  { keys:"Ctrl+Y",  func:"다시 실행",             cat:"essential", importance:3 },
  { keys:"Ctrl+S",  func:"저장",                  cat:"essential", importance:3 },
  { keys:"F2",      func:"셀 편집 모드",          cat:"essential", importance:3 },
  { keys:"F4",      func:"절대참조 고정 ($)",     cat:"essential", importance:3 },
  { keys:"Ctrl+1",  func:"셀 서식 창 열기",       cat:"essential", importance:3 },
  { keys:"Alt+=",   func:"자동 합계",             cat:"essential", importance:3 },
  /* navigate */
  { keys:"Ctrl+방향키", func:"데이터 끝으로 이동",  cat:"navigate", importance:3 },
  { keys:"Ctrl+Home",   func:"시트 처음(A1)으로",   cat:"navigate", importance:3 },
  { keys:"Ctrl+End",    func:"데이터 끝 셀로",       cat:"navigate", importance:3 },
  { keys:"Ctrl+Shift+방향키", func:"끝까지 범위 선택", cat:"navigate", importance:3 },
  { keys:"Ctrl+Page Up",   func:"왼쪽 시트로 이동",  cat:"navigate", importance:2 },
  { keys:"Ctrl+Page Down", func:"오른쪽 시트로 이동",cat:"navigate", importance:2 },
  /* edit */
  { keys:"Ctrl+D",         func:"아래 방향 채우기",       cat:"edit", importance:2 },
  { keys:"Ctrl+R",         func:"오른쪽 방향 채우기",     cat:"edit", importance:2 },
  { keys:"Alt+Enter",      func:"셀 안에서 줄바꿈",       cat:"edit", importance:3 },
  { keys:"Ctrl+;",         func:"오늘 날짜 입력",          cat:"edit", importance:2 },
  { keys:"Ctrl+Shift+;",   func:"현재 시간 입력",          cat:"edit", importance:2 },
  { keys:"Ctrl+F",         func:"찾기",                    cat:"edit", importance:2 },
  { keys:"Ctrl+H",         func:"찾아 바꾸기",             cat:"edit", importance:2 },
  { keys:"Ctrl+G",         func:"이동 (빈셀 선택 등)",     cat:"edit", importance:2 },
  /* format */
  { keys:"Ctrl+B",         func:"굵게",                    cat:"format", importance:2 },
  { keys:"Ctrl+I",         func:"기울임",                  cat:"format", importance:1 },
  { keys:"Ctrl+U",         func:"밑줄",                    cat:"format", importance:1 },
  { keys:"Ctrl+Shift+%",   func:"퍼센트 서식",            cat:"format", importance:2 },
  { keys:"Ctrl+Shift+!",   func:"천단위 쉼표 서식",       cat:"format", importance:2 },
  { keys:"Ctrl+Shift+@",   func:"시간 서식",              cat:"format", importance:1 },
  /* formula */
  { keys:"Ctrl+`",         func:"수식 표시/숨기기",       cat:"formula", importance:2 },
  { keys:"Ctrl+Shift+Enter", func:"배열 수식 입력",       cat:"formula", importance:2 },
  { keys:"Shift+F3",       func:"함수 마법사",            cat:"formula", importance:2 },
  /* sheet */
  { keys:"Ctrl+T",         func:"표(Table) 만들기",        cat:"sheet", importance:2 },
  { keys:"Ctrl+Shift+L",   func:"필터 켜기/끄기",         cat:"sheet", importance:2 },
  { keys:"Shift+F11",      func:"새 시트 삽입",            cat:"sheet", importance:2 },
  { keys:"Ctrl+W",         func:"파일 닫기",               cat:"sheet", importance:1 },
  { keys:"Ctrl+N",         func:"새 파일",                 cat:"sheet", importance:1 },
];

ExcelMaster.initShortcuts = () => {
  ExcelMaster.recent.add("pages/shortcuts.html", "단축키");

  const all = ExcelMaster.SHORTCUT_DATA;

  /* ── category renderer ── */
  const catMeta = {
    essential: { label:"⭐ 필수 10개", color:"#dc2626" },
    navigate:  { label:"🧭 이동/선택", color:"#2563eb" },
    edit:      { label:"✏️ 편집",      color:"#16a34a" },
    format:    { label:"🎨 서식",      color:"#9333ea" },
    formula:   { label:"🔣 수식",      color:"#ea580c" },
    sheet:     { label:"📋 시트",      color:"#0891b2" },
  };

  const container = document.getElementById("sc-list");
  if (!container) return;

  const demoSheet = new VirtualExcelEngine("#sc-demo-sheet", {
    rows: 6, cols: 5,
    initialData: { A1:"매출현황", B1:"수량", C1:"단가", D1:"금액",
                   A2:"노트북",  B2:"5",    C2:"1200000",
                   A3:"모니터",  B3:"10",   C3:"350000",
                   A4:"키보드",  B4:"20",   C4:"89000" },
    showFormatBar: true, showFilter: true,
    title: "단축키실습.xlsx",
  });

  const kb = ExcelMaster.createKeyboardViz?.("#sc-keyboard");

  Object.entries(catMeta).forEach(([cat, meta]) => {
    const items = all.filter(s => s.cat === cat);
    if (!items.length) return;
    const sec = document.createElement("section");
    sec.id = `sc-${cat}`;
    sec.className = "shortcut-category";
    sec.innerHTML = `<h2 class="shortcut-category__title" style="border-color:${meta.color}">${meta.label}</h2>`;

    items.forEach(sc => {
      const stars = "⭐".repeat(sc.importance);
      const card  = document.createElement("div");
      card.className = "shortcut-interactive";
      card.dataset.keys = sc.keys;
      card.innerHTML = `
        <div>
          <div class="shortcut-card__keys">
            ${sc.keys.split("+").map(k=>`<span class="shortcut-card__key-badge">${k.trim()}</span>`).join('<span style="padding:0 4px;color:var(--color-text-muted)">+</span>')}
          </div>
          <h3 class="shortcut-card__title">${sc.func}</h3>
          <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px">${stars}</div>
        </div>
        <div class="shortcut-demo-area">
          <button class="btn btn--primary btn--sm sc-play-btn">▶ 시연</button>
        </div>`;

      card.querySelector(".sc-play-btn").addEventListener("click", e => {
        e.stopPropagation();
        document.querySelectorAll(".shortcut-interactive").forEach(c=>c.classList.remove("is-playing"));
        card.classList.add("is-playing");
        kb?.highlightShortcut(sc.keys);

        /* simulate action on demo sheet */
        if (sc.keys === "Alt+=" ) demoSheet.autoSum("D5", "D2:D4");
        if (sc.keys === "Ctrl+Shift+L") demoSheet.toggleFilter();
        if (sc.keys === "Ctrl+T")  ExcelMaster.toast("표(Table) 생성 시뮬레이션!", "success");
        if (sc.keys === "Ctrl+S")  ExcelMaster.toast("Ctrl+S — 저장되었습니다!", "success");

        setTimeout(() => card.classList.remove("is-playing"), 1500);
      });
      card.addEventListener("click", () => card.querySelector(".sc-play-btn").click());
      sec.appendChild(card);
    });
    container.appendChild(sec);
  });

  /* ═══════════════════════════════════════
     퀴즈 트레이너 (#sc-quiz)
  ═══════════════════════════════════════ */
  const quizPool = all.slice();
  let quizMode   = "func-to-key"; /* or "key-to-func" */
  let score      = 0;
  let total      = 0;
  let wrongList  = [];
  let todayCount = parseInt(ExcelMaster.storage.get("sc-today-count",0),10);

  const quizApp   = document.getElementById("sc-quiz-app");
  const modeLabel = document.getElementById("sc-quiz-mode");
  const scoreLbl  = document.getElementById("sc-score");
  const wrongBtn  = document.getElementById("sc-show-wrong");

  function shuffle(arr) {
    for(let i=arr.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [arr[i],arr[j]]=[arr[j],arr[i]];
    }
    return arr;
  }

  function renderQuiz() {
    if (!quizApp) return;
    const pool  = wrongList.length ? wrongList : shuffle([...quizPool]);
    const item  = pool[Math.floor(Math.random()*pool.length)];

    if (quizMode === "func-to-key") {
      /* mode 1: 기능 → 단축키 입력 */
      quizApp.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-badge">모드: 기능 → 단축키 입력</div>
          <div class="quiz-card__question">"${item.func}" — 이 기능의 단축키는?</div>
          <div class="practice-area__input-wrap">
            <input class="practice-area__input sc-key-input" placeholder="예: Ctrl+C" autocomplete="off">
            <button class="btn btn--primary sc-submit-btn">확인</button>
          </div>
          <div class="quiz-feedback" hidden></div>
        </div>`;

      const input = quizApp.querySelector(".sc-key-input");
      input.focus();

      function submit() {
        const val = input.value.trim().toLowerCase().replace(/\s+/g,"");
        const ans = item.keys.toLowerCase().replace(/\s+/g,"");
        const correct = val === ans;
        total++;
        if (correct) {
          score++;
          todayCount++;
          ExcelMaster.storage.set("sc-today-count", todayCount);
          wrongList = wrongList.filter(w=>w.keys!==item.keys);
          showFeedback(true, `✅ 정답! <b>${item.keys}</b>`);
          kb?.highlightShortcut(item.keys);
        } else {
          if (!wrongList.find(w=>w.keys===item.keys)) wrongList.push(item);
          showFeedback(false, `❌ 오답. 정답: <b>${item.keys}</b>`);
        }
        updateScore();
      }

      quizApp.querySelector(".sc-submit-btn").addEventListener("click", submit);
      input.addEventListener("keydown", e=>{ if(e.key==="Enter") submit(); });

    } else {
      /* mode 2: 단축키 → 기능 4지선다 */
      const choices = [item];
      while (choices.length < 4) {
        const r = quizPool[Math.floor(Math.random()*quizPool.length)];
        if (!choices.find(c=>c.keys===r.keys)) choices.push(r);
      }
      shuffle(choices);

      quizApp.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-badge">모드: 단축키 → 기능 선택</div>
          <div class="quiz-card__question">
            ${item.keys.split("+").map(k=>`<span class="shortcut-card__key-badge" style="font-size:16px">${k.trim()}</span>`).join('<span style="padding:0 6px">+</span>')}
            <br><span style="font-size:15px;color:var(--color-text-muted)">이 단축키의 기능은?</span>
          </div>
          <div class="quiz-options" style="margin-top:16px">
            ${choices.map(c=>`<button class="quiz-option" data-keys="${c.keys}">${c.func}</button>`).join("")}
          </div>
          <div class="quiz-feedback" hidden></div>
        </div>`;

      quizApp.querySelectorAll(".quiz-option").forEach(btn => {
        btn.addEventListener("click", () => {
          const correct = btn.dataset.keys === item.keys;
          total++;
          quizApp.querySelectorAll(".quiz-option").forEach(b=>{
            b.disabled = true;
            if (b.dataset.keys === item.keys) b.classList.add("is-correct");
          });
          if (correct) {
            score++;
            todayCount++;
            ExcelMaster.storage.set("sc-today-count", todayCount);
            btn.classList.add("is-correct");
            wrongList = wrongList.filter(w=>w.keys!==item.keys);
            showFeedback(true, `✅ 정답! <b>${item.keys}</b> = ${item.func}`);
            kb?.highlightShortcut(item.keys);
          } else {
            btn.classList.add("is-wrong");
            if (!wrongList.find(w=>w.keys===item.keys)) wrongList.push(item);
            showFeedback(false, `❌ 오답. 정답: <b>${item.keys}</b>`);
          }
          updateScore();
          setTimeout(renderQuiz, 1400);
        });
      });
    }
  }

  function showFeedback(correct, msg) {
    const fb = quizApp.querySelector(".quiz-feedback");
    fb.hidden = false;
    fb.innerHTML = msg;
    fb.style.color = correct ? "var(--color-success)" : "var(--color-error)";
    if (!correct) setTimeout(renderQuiz, 1800);
  }

  function updateScore() {
    if (scoreLbl) {
      const rate = total ? Math.round(score/total*100) : 0;
      scoreLbl.textContent = `정답률 ${rate}% (${score}/${total}) · 오늘 학습 ${todayCount}개`;
    }
    if (wrongBtn) wrongBtn.hidden = !wrongList.length;
  }

  /* mode toggle */
  document.getElementById("sc-mode-1")?.addEventListener("click", () => {
    quizMode = "func-to-key";
    document.getElementById("sc-mode-1").classList.add("is-active");
    document.getElementById("sc-mode-2").classList.remove("is-active");
    renderQuiz();
  });
  document.getElementById("sc-mode-2")?.addEventListener("click", () => {
    quizMode = "key-to-func";
    document.getElementById("sc-mode-2").classList.add("is-active");
    document.getElementById("sc-mode-1").classList.remove("is-active");
    renderQuiz();
  });

  /* wrong-only toggle */
  wrongBtn?.addEventListener("click", () => {
    ExcelMaster.toast(`틀린 단축키 ${wrongList.length}개 복습 시작!`);
    renderQuiz();
  });

  document.getElementById("sc-next-btn")?.addEventListener("click", renderQuiz);

  renderQuiz();
  updateScore();
};
