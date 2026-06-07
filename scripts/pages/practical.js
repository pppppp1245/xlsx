/**
 * practical.js — 실무용 페이지
 * 6 섹션: 급여대장 / 근태관리 / 매출보고서 / 예산비교 / 견적서 / 대시보드
 */
ExcelMaster.initPractical = () => {
  ExcelMaster.recent.add("pages/practical.html", "실무용");

  /* ── helper: build section ── */
  function buildSection(sectionEl, cfg) {
    if (!sectionEl) return;
    sectionEl.innerHTML = `
      <div class="project-card">
        <div class="project-card__header">
          <div class="project-card__number">${cfg.tag}</div>
          <h2 class="project-card__title">${cfg.title}</h2>
          <p style="opacity:.85;font-size:14px;margin-top:6px">${cfg.subtitle}</p>
        </div>
        <div class="project-card__body">
          <div class="lm-context" style="margin-bottom:20px">💼 ${cfg.context}</div>
          <div class="practical-steps">
            ${cfg.steps.map((s, i) => `
              <div class="practical-step" data-step="${i}">
                <div class="practical-step__label">Step ${i + 1}</div>
                <div class="practical-step__desc">${s.desc}</div>
              </div>`).join("")}
          </div>
          <div id="${cfg.id}-sheet" style="margin:24px 0"></div>
          <div class="lm-verify-area">
            <button class="btn btn--primary ${cfg.id}-verify">✅ 미션 완료 확인</button>
            <button class="btn btn--secondary ${cfg.id}-hint">💡 힌트</button>
          </div>
          <div class="${cfg.id}-feedback" style="margin-top:12px"></div>
          <div class="${cfg.id}-hint-box" hidden style="margin-top:12px;padding:14px 18px;background:#fef9c3;border-radius:12px;font-size:14px;line-height:1.7;color:#854d0e">${cfg.hint}</div>
          <div class="practical-funcs" style="margin-top:20px">
            <span style="font-size:13px;font-weight:700;color:var(--color-text-muted)">핵심 함수:</span>
            ${cfg.keyFuncs.map(f => `<code class="func-tag">${f}</code>`).join("")}
          </div>
        </div>
      </div>`;

    /* build sheet */
    const sheet = new VirtualExcelEngine(`#${cfg.id}-sheet`, {
      rows: cfg.rows || 8,
      cols: cfg.cols || 8,
      initialData: cfg.data,
      showFormatBar: true,
      showFilter: cfg.filter || false,
      title: `${cfg.title}.xlsx`,
    });
    /* lock header row */
    if (cfg.lockRows) {
      for (let c = 0; c < (cfg.cols || 8); c++) {
        const ref = String.fromCharCode(65 + c) + "1";
        if (sheet.cells[ref]) {
          sheet.cells[ref].readOnly = true;
          sheet.cells[ref].classList.add("ve-locked");
        }
      }
    }
    /* highlight target cells */
    (cfg.highlight || []).forEach(ref =>
      sheet.cells[ref]?.classList.add("ve-highlight"));

    sectionEl.querySelector(`.${cfg.id}-verify`).addEventListener("click", () => {
      const fb  = sectionEl.querySelector(`.${cfg.id}-feedback`);
      const ok  = cfg.verify(sheet);
      if (ok) {
        fb.innerHTML = '<div class="lm-feedback--ok"><span class="check-animation">✓</span> 미션 완료! 실무 역량 +1</div>';
        ExcelMaster.progress.markComplete("practical", cfg.id);
        ExcelMaster.toast("실무 미션 완료! 🎉", "success");
      } else {
        fb.innerHTML = '<div class="lm-feedback--err">❌ 아직 정확하지 않습니다. 힌트를 확인하세요.</div>';
        sectionEl.querySelector(`.${cfg.id}-hint-box`).hidden = false;
      }
    });
    sectionEl.querySelector(`.${cfg.id}-hint`).addEventListener("click", () => {
      sectionEl.querySelector(`.${cfg.id}-hint-box`).hidden = false;
    });
  }

  /* ════════════════════════════════════════
     #sec-salary  급여 대장
  ════════════════════════════════════════ */
  buildSection(document.getElementById("sec-salary"), {
    id: "sec-salary", tag: "실무 01", filter: true, lockRows: true,
    title: "급여 대장 만들기",
    subtitle: "경리/인사팀 필수 — 매월 급여일 전에 만드는 파일",
    context: "중소기업 경리 담당자로 입사 첫날, 팀장이 '이번 달 급여 대장 만들어봐'라고 합니다.",
    rows: 6, cols: 9,
    data: {
      A1:"사원번호", B1:"성명",   C1:"부서",  D1:"기본급",
      E1:"식대",    F1:"교통비",  G1:"총지급", H1:"소득세", I1:"실수령액",
      A2:"EMP001", B2:"김민수", C2:"영업",   D2:"3000000", E2:"100000", F2:"100000",
      A3:"EMP002", B3:"이서연", C3:"마케팅", D3:"2800000", E3:"100000", F3:"100000",
      A4:"EMP003", B4:"박준호", C4:"개발",   D4:"3500000", E4:"100000", F4:"100000",
    },
    highlight: ["G2","H2","I2","G3","H3","I3","G4","H4","I4"],
    hint: `
      G2 = =SUM(D2:F2)   (총지급 = 기본급+식대+교통비)<br>
      H2 = =ROUND(D2*0.033,0)  (소득세 ≈ 기본급×3.3%)<br>
      I2 = =G2-H2   (실수령액 = 총지급 - 소득세)<br>
      G2~I4 수식 입력 후 "확인하기"를 클릭하세요.`,
    keyFuncs: ["SUM","ROUND","×연산자"],
    steps: [
      { desc: "G2에 <code>=SUM(D2:F2)</code> 입력 → 총지급액" },
      { desc: "H2에 <code>=ROUND(D2*0.033,0)</code> 입력 → 소득세" },
      { desc: "I2에 <code>=G2-H2</code> 입력 → 실수령액" },
      { desc: "G2:I2 선택 → G4:I4까지 수식 복사" },
    ],
    verify: (sheet) => {
      const g2 = parseFloat(sheet.getValue("G2"));
      const h2 = parseFloat(sheet.getValue("H2"));
      const i2 = parseFloat(sheet.getValue("I2"));
      const gRaw = sheet.getRaw("G2");
      return gRaw.startsWith("=") && g2 === 3200000 && Math.abs(h2 - 99000) <= 1000 && Math.abs(i2 - 3101000) <= 2000;
    },
  });

  /* ════════════════════════════════════════
     #sec-attendance  근태 관리
  ════════════════════════════════════════ */
  buildSection(document.getElementById("sec-attendance"), {
    id: "sec-attendance", tag: "실무 02", filter: true, lockRows: true,
    title: "근태 관리표",
    subtitle: "인사팀 — 월별 출결 현황, 지각/조퇴/결근 자동 집계",
    context: "인사팀에서 이번 달 직원 출근 현황을 정리하고 지각 횟수를 자동으로 세야 합니다.",
    rows: 7, cols: 7,
    data: {
      A1:"성명",  B1:"출근",  C1:"지각",  D1:"조퇴",  E1:"결근",  F1:"근무일",  G1:"정상출근",
      A2:"김민수",B2:"20",   C2:"2",     D2:"1",     E2:"0",
      A3:"이서연",B3:"19",   C3:"0",     D3:"0",     E3:"1",
      A4:"박준호",B4:"21",   C4:"3",     D4:"0",     E4:"0",
    },
    highlight: ["F2","G2","F3","G3","F4","G4"],
    hint: `F2 = =SUM(B2:E2) (총 근무 관련일)<br>G2 = =B2-C2-D2 (정상출근 = 출근 - 지각 - 조퇴)`,
    keyFuncs: ["SUM","COUNTIF","연산자"],
    steps: [
      { desc: "F2에 <code>=SUM(B2:E2)</code> 입력 → 총 근무 관련일" },
      { desc: "G2에 <code>=B2-C2-D2</code> 입력 → 정상출근일" },
      { desc: "F2:G2 → F4:G4 수식 복사" },
    ],
    verify: (sheet) => {
      const f2raw = sheet.getRaw("F2");
      const g2raw = sheet.getRaw("G2");
      return f2raw.startsWith("=") && g2raw.startsWith("=");
    },
  });

  /* ════════════════════════════════════════
     #sec-sales-report  매출 보고서
  ════════════════════════════════════════ */
  buildSection(document.getElementById("sec-sales-report"), {
    id: "sec-sales-report", tag: "실무 03", filter: true, lockRows: true,
    title: "매출 보고서",
    subtitle: "영업팀/기획팀 — 월별·분기별 매출, 전월 대비 증감률",
    context: "영업팀 막내로, 이번 달 매출 보고서를 만들어 팀장에게 보고해야 합니다.",
    rows: 7, cols: 6,
    data: {
      A1:"월",  B1:"매출",     C1:"목표",     D1:"달성률",  E1:"전월대비",
      A2:"1월", B2:"42000000", C2:"40000000",
      A3:"2월", B3:"38000000", C3:"42000000",
      A4:"3월", B4:"51000000", C4:"45000000",
    },
    highlight: ["D2","E2","D3","E3","D4","E4"],
    hint: `
      D2 = <code>=B2/C2</code> (달성률, % 형식으로 서식 지정)<br>
      E3 = <code>=(B3-B2)/B2</code> (전월대비 증감률, 1월은 공란)`,
    keyFuncs: ["나누기(/)", "ROUND", "TEXT", "조건부 서식"],
    steps: [
      { desc: "D2에 <code>=B2/C2</code> 입력 → 달성률 (서식: %)" },
      { desc: "E3에 <code>=(B3-B2)/B2</code> 입력 → 전월대비" },
      { desc: "D2:D4, E3:E4 수식 채우기" },
    ],
    verify: (sheet) => {
      const d2raw = sheet.getRaw("D2");
      return d2raw.startsWith("=") && d2raw.includes("B2");
    },
  });

  /* ════════════════════════════════════════
     #sec-budget  예산 vs 실적
  ════════════════════════════════════════ */
  buildSection(document.getElementById("sec-budget"), {
    id: "sec-budget", tag: "실무 04", lockRows: true,
    title: "예산 vs 실적 비교표",
    subtitle: "기획팀/재무팀 — 예산 대비 실적 차이와 달성률 계산",
    context: "기획팀 인턴으로, 상반기 예산 집행 현황을 비교 분석해야 합니다.",
    rows: 7, cols: 6,
    data: {
      A1:"항목",      B1:"예산",      C1:"실적",     D1:"차이",    E1:"달성률",
      A2:"인건비",    B2:"50000000",  C2:"48000000",
      A3:"마케팅",    B3:"20000000",  C3:"23000000",
      A4:"운영비",    B4:"15000000",  C4:"14200000",
      A5:"합계",
    },
    highlight: ["D2","E2","D3","E3","D4","E4","B5","C5"],
    hint: `
      D2 = <code>=C2-B2</code> (차이 = 실적 - 예산, 음수면 절감)<br>
      E2 = <code>=C2/B2</code> (달성률)<br>
      B5 = <code>=SUM(B2:B4)</code> (예산 합계)`,
    keyFuncs: ["SUM","나누기(/)","조건부 서식"],
    steps: [
      { desc: "D2에 <code>=C2-B2</code> → 차이 계산" },
      { desc: "E2에 <code>=C2/B2</code> → 달성률 (% 서식)" },
      { desc: "B5, C5에 <code>=SUM(B2:B4)</code> → 합계" },
    ],
    verify: (sheet) => {
      const d2raw = sheet.getRaw("D2");
      const b5raw = sheet.getRaw("B5");
      return d2raw.startsWith("=") && b5raw.startsWith("=");
    },
  });

  /* ════════════════════════════════════════
     #sec-invoice  견적서
  ════════════════════════════════════════ */
  buildSection(document.getElementById("sec-invoice"), {
    id: "sec-invoice", tag: "실무 05", lockRows: true,
    title: "견적서 / 거래명세서",
    subtitle: "영업·총무팀 — 단가×수량 자동 계산, 부가세 포함 합계",
    context: "거래처에 보낼 견적서를 만들어야 합니다. 단가와 수량을 넣으면 금액이 자동 계산되어야 합니다.",
    rows: 8, cols: 6,
    data: {
      A1:"품목",        B1:"규격",    C1:"수량",  D1:"단가",      E1:"금액",       F1:"비고",
      A2:"사무용 의자", B2:"기본형",  C2:"5",     D2:"150000",
      A3:"책상",        B3:"L형",     C3:"3",     D3:"350000",
      A4:"노트북",      B4:"14인치",  C4:"2",     D4:"1200000",
      A6:"소계",
      A7:"부가세(10%)",
      A8:"합계",
    },
    highlight: ["E2","E3","E4","E6","E7","E8"],
    hint: `
      E2 = <code>=C2*D2</code> (금액 = 수량 × 단가)<br>
      E6 = <code>=SUM(E2:E5)</code> (소계)<br>
      E7 = <code>=E6*0.1</code> (부가세 10%)<br>
      E8 = <code>=E6+E7</code> (최종 합계)`,
    keyFuncs: ["곱하기(*)", "SUM", "부가세 계산"],
    steps: [
      { desc: "E2에 <code>=C2*D2</code> → 금액 계산, E4까지 복사" },
      { desc: "E6에 <code>=SUM(E2:E5)</code> → 소계" },
      { desc: "E7에 <code>=E6*0.1</code> → 부가세" },
      { desc: "E8에 <code>=E6+E7</code> → 최종 합계" },
    ],
    verify: (sheet) => {
      const e2raw = sheet.getRaw("E2");
      const e6raw = sheet.getRaw("E6");
      return e2raw.startsWith("=") && e2raw.includes("*") &&
             e6raw.startsWith("=") && e6raw.toUpperCase().includes("SUM");
    },
  });

  /* ════════════════════════════════════════
     #sec-dashboard  경영 대시보드
  ════════════════════════════════════════ */
  const dashEl = document.getElementById("sec-dashboard");
  if (dashEl) {
    dashEl.innerHTML = `
      <div class="project-card">
        <div class="project-card__header">
          <div class="project-card__number">실무 06</div>
          <h2 class="project-card__title">경영 현황 대시보드</h2>
          <p style="opacity:.85;font-size:14px;margin-top:6px">KPI 카드 + 실시간 집계</p>
        </div>
        <div class="project-card__body">
          <div class="lm-context" style="margin-bottom:20px">
            💼 경영지원팀에서 임원 보고용 대시보드를 매주 업데이트합니다.
          </div>
          <div class="dashboard-kpi-grid" id="kpi-grid"></div>
          <div id="dashboard-sheet" style="margin-top:24px"></div>
          <div class="practical-funcs" style="margin-top:20px">
            <span style="font-size:13px;font-weight:700;color:var(--color-text-muted)">핵심 기술:</span>
            <code class="func-tag">SUMIF</code>
            <code class="func-tag">COUNTIF</code>
            <code class="func-tag">조건부 서식</code>
            <code class="func-tag">피벗 연동</code>
          </div>
        </div>
      </div>`;

    const dashData = {
      A1:"월",  B1:"부서", C1:"매출",      D1:"비용",      E1:"이익",
      A2:"1월", B2:"영업", C2:"45000000",  D2:"12000000",
      A3:"1월", B3:"마케팅",C3:"18000000", D3:"8000000",
      A4:"2월", B4:"영업", C4:"52000000",  D4:"13000000",
      A5:"2월", B5:"마케팅",C5:"21000000", D5:"9000000",
      A6:"3월", B6:"영업", C6:"48000000",  D6:"11000000",
    };
    /* compute E column */
    ["2","3","4","5","6"].forEach(r => {
      dashData[`E${r}`] = `=C${r}-D${r}`;
    });

    const dashSheet = new VirtualExcelEngine("#dashboard-sheet", {
      rows: 8, cols: 6,
      initialData: dashData,
      showFormatBar: true,
      showFilter: true,
      title: "경영대시보드.xlsx",
    });
    dashSheet.recalculateAll();

    /* KPI cards */
    const kpiGrid = document.getElementById("kpi-grid");
    const totalSales  = [2,3,4,5,6].reduce((s,r)=>s+parseFloat(dashData[`C${r}`]||0),0);
    const totalCost   = [2,3,4,5,6].reduce((s,r)=>s+parseFloat(dashData[`D${r}`]||0),0);
    const totalProfit = totalSales - totalCost;
    const profitRate  = Math.round(totalProfit/totalSales*100);
    [
      {label:"총 매출",   value:`₩${(totalSales/1e8).toFixed(1)}억`,  icon:"💰", trend:"+12%"},
      {label:"총 비용",   value:`₩${(totalCost/1e6).toFixed(0)}백만`,  icon:"💸", trend:"-3%"},
      {label:"순이익",    value:`₩${(totalProfit/1e6).toFixed(0)}백만`,icon:"📈", trend:"+18%"},
      {label:"이익률",    value:`${profitRate}%`,                       icon:"🎯", trend:"목표 30%"},
    ].forEach(k => {
      const card = document.createElement("div");
      card.className = "kpi-card";
      card.innerHTML = `
        <div class="kpi-card__icon">${k.icon}</div>
        <div class="kpi-card__label">${k.label}</div>
        <div class="kpi-card__value">${k.value}</div>
        <div class="kpi-card__trend">${k.trend}</div>`;
      kpiGrid.appendChild(card);
    });
  }
};
