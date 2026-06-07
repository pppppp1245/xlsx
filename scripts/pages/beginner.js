/**
 * beginner.js — 7 interactive modules
 */
ExcelMaster.initBeginner = () => {
  ExcelMaster.recent.add("pages/beginner.html", "기초");

  /* ── helper shorthand ── */
  const M = (id, cfg) => ExcelMaster.createLearningModule(`#${id}`, { id, pageId:"beginner", ...cfg });

  /* ══════════════════════════════
     1. 엑셀 화면 구성
  ══════════════════════════════ */
  M("lm-interface", {
    title: "엑셀 화면 구성 이해",
    context: "입사 첫날 컴퓨터를 켜면 Excel 파일을 열어야 합니다. 화면이 낯설지 않도록 구성을 먼저 익힙니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>리본 메뉴</strong> — 상단의 탭(홈, 삽입, 수식…)과 버튼 모음</li>
        <li><strong>이름 상자</strong> — 좌상단, 현재 선택된 셀 주소(예: A1) 표시</li>
        <li><strong>수식 입력줄</strong> — 선택된 셀의 내용/수식 표시·편집</li>
        <li><strong>셀(Cell)</strong> — 행과 열이 만나는 사각형 (A1, B3 등)</li>
        <li><strong>시트 탭</strong> — 하단의 Sheet1, Sheet2…</li>
      </ul>`,
    example: "아래 가상 엑셀에서 수식 입력줄과 이름 상자를 확인하세요. 셀을 클릭하면 주소가 이름 상자에 표시됩니다.",
    practiceTitle: "C3 셀을 클릭하세요 (이름 상자가 C3 으로 바뀌는지 확인)",
    hint: "C3 셀을 마우스로 클릭하면 이름 상자(좌상단)에 'C3' 이 표시됩니다.",
    answer: {},
    excelOptions: {
      rows:5, cols:5,
      initialData:{ A1:"이름", B1:"부서", C1:"직급", A2:"김민수", B2:"영업", C2:"대리" },
    },
    excelMount: (sheet, mode) => {
      if (mode==="practice") {
        sheet.options.onCellSelect = ref => { sheet._lastRef = ref; };
      }
    },
    onVerify: (sheet) => {
      const ref = sheet._lastRef || sheet.selectedRef;
      return ref === "C3"
        ? { success:true, message:"C3 을 선택했습니다! 이름 상자 확인 완료." }
        : { success:false, message:`현재 선택: ${ref} — C3 셀을 클릭하세요.` };
    },
  });

  /* ══════════════════════════════
     2. 셀 이동
  ══════════════════════════════ */
  M("lm-navigation", {
    title: "셀 이동 방법",
    context: "수천 행의 데이터 파일에서 마우스 스크롤로 이동하면 시간이 너무 걸립니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>방향키</strong> — 인접 셀 이동</li>
        <li><strong>Ctrl+방향키</strong> — 데이터 끝 셀로 점프</li>
        <li><strong>Ctrl+Home</strong> — A1으로 이동</li>
        <li><strong>Ctrl+End</strong> — 데이터 마지막 셀로</li>
        <li><strong>이름 상자 클릭 후 주소 입력</strong> — 예: B100 Enter</li>
      </ul>`,
    example: "아래 표에서 B5 셀을 클릭해보세요.",
    practiceTitle: "수식 입력줄 왼쪽 이름 상자를 클릭하고 'D4' 를 입력 후 Enter",
    hint: "이름 상자(셀 주소 표시 칸)를 직접 클릭하고 D4를 입력하면 해당 셀로 이동합니다.",
    answer: {},
    excelOptions: {
      rows:6, cols:5,
      initialData:{ A1:"월", B1:"매출", C1:"비용", A2:"1월", B2:"1000", C2:"800",
                    A3:"2월", B3:"1200", C3:"900", A4:"3월", B4:"950", C4:"750" },
    },
    excelMount: (sheet, mode) => {
      if (mode==="practice") {
        sheet.options.onCellSelect = ref => { sheet._lastRef = ref; };
      }
    },
    onVerify: (sheet) => {
      const ref = sheet._lastRef || sheet.selectedRef;
      return ref === "D4"
        ? { success:true, message:"D4로 이동 성공!" }
        : { success:false, message:`현재: ${ref} — 이름 상자에 D4 를 입력하세요` };
    },
  });

  /* ══════════════════════════════
     3. 데이터 입력
  ══════════════════════════════ */
  M("lm-data-entry", {
    title: "데이터 입력 (텍스트·숫자·날짜)",
    context: "새 직원명단 파일을 처음 만들 때 가장 먼저 하는 작업이 데이터 입력입니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>텍스트</strong> — 그냥 입력. 셀 좌측 정렬.</li>
        <li><strong>숫자</strong> — 숫자만 입력. 셀 우측 정렬. 연산 가능.</li>
        <li><strong>날짜</strong> — 2024-03-01 또는 2024/3/1 형식 입력</li>
        <li><strong>Enter</strong> — 아래 셀로 이동 / <strong>Tab</strong> — 오른쪽 셀로</li>
      </ul>`,
    example: "A1에 이름, B1에 나이, C1에 입사일을 헤더로 입력합니다.",
    practiceTitle: "A2=홍길동, B2=28, C2=2024-03-01 입력",
    hint: "A2 클릭 → 홍길동 → Tab → 28 → Tab → 2024-03-01 → Enter",
    answer: { A2:"홍길동", B2:"28", C2:"2024-03-01" },
    excelOptions: {
      rows:5, cols:5,
      initialData: { A1:"이름", B1:"나이", C1:"입사일" },
      locked: ["A1","B1","C1"],
      highlight: ["A2","B2","C2"],
    },
    onVerify: (sheet) => {
      const a2 = sheet.getValue("A2").toString().trim();
      const b2 = sheet.getValue("B2").toString().trim();
      const c2 = sheet.getValue("C2").toString().trim();
      const ok = a2 === "홍길동" && b2 === "28" && c2 === "2024-03-01";
      return ok
        ? { success:true, message:`A2=${a2}, B2=${b2}, C2=${c2} 입력 완료!` }
        : { success:false, message:`A2=홍길동, B2=28, C2=2024-03-01 로 입력하세요. (현재: ${a2}, ${b2}, ${c2})` };
    },
  });

  /* ══════════════════════════════
     4. 자동 채우기
  ══════════════════════════════ */
  M("lm-autofill", {
    title: "자동 채우기 — 연속 숫자·날짜·목록",
    context: "1월~12월 열 헤더, 1번~100번 번호를 일일이 입력하면 너무 느립니다.",
    explain: `
      <ul class="learn-list">
        <li>셀 오른쪽 하단 <strong>채우기 핸들(■)</strong>을 드래그</li>
        <li>숫자: A1=1, A2=2 선택 후 드래그 → 3,4,5…</li>
        <li>날짜: 2024-01-01 입력 후 드래그 → 01-02, 01-03…</li>
        <li>요일/월: 월, 화 입력 후 드래그 → 수, 목…</li>
      </ul>`,
    example: "A1~A3까지 1,2,3 이 입력된 상태. A4~A6 까지 드래그로 이어집니다.",
    practiceTitle: "A1=1 을 입력한 뒤 채우기 핸들로 A3 까지 자동채우기 (A2=2, A3=3 이 되어야 함)",
    hint: "A1에 1, A2에 2 입력 → A1:A2 선택 → 우하단 ■ 드래그 → A3까지",
    answer: { A1:"1", A2:"2" },
    excelOptions: {
      rows:6, cols:4,
      highlight: ["A1","A2","A3"],
    },
    onVerify: (sheet) => {
      const a1 = sheet.getValue("A1");
      const a2 = sheet.getValue("A2");
      const a3 = sheet.getValue("A3");
      return (String(a1)==="1" && String(a2)==="2" && String(a3)==="3")
        ? { success:true, message:"A1=1, A2=2, A3=3 완성!" }
        : { success:false, message:`A1=${a1}, A2=${a2}, A3=${a3} — 채우기 핸들을 드래그하세요` };
    },
  });

  /* ══════════════════════════════
     5. 기본 수식
  ══════════════════════════════ */
  M("lm-basic-formula", {
    title: "기본 수식 — SUM, AVERAGE, COUNT",
    context: "팀장이 '이 숫자들 합계랑 평균 좀 내줘' 라고 합니다. 수식 없이 손으로 계산하면 실수가 납니다.",
    explain: `
      <ul class="learn-list">
        <li>수식은 반드시 <strong>=</strong> 로 시작</li>
        <li><code>=A1+B1</code> 직접 덧셈</li>
        <li><code>=SUM(A1:A5)</code> A1부터 A5까지 합계</li>
        <li><code>=AVERAGE(A1:A5)</code> 평균</li>
        <li><code>=COUNT(A1:A5)</code> 숫자 셀 개수</li>
      </ul>`,
    example: "B1~B5에 100,200,300,400,500 입력, B6에 합계 수식.",
    practiceTitle: "B6 에 =SUM(B1:B5) 입력 → 결과 1500 확인",
    hint: "B6 셀 클릭 → =SUM(B1:B5) 입력 → Enter",
    answer: { B6:"=SUM(B1:B5)" },
    excelOptions: {
      rows:8, cols:4,
      initialData:{ A1:"월",A2:"1월",A3:"2월",A4:"3월",A5:"4월",A6:"5월",A7:"합계",
                    B1:"매출",B2:"100",B3:"200",B4:"300",B5:"400",B6:"500" },
      locked:["A1","A2","A3","A4","A5","A6","A7","B1","B2","B3","B4","B5","B6"],
      highlight:["B7"],
    },
    excelMount: (sheet, mode) => {
      if (mode==="practice") {
        /* reassign rows for practice: data in B1:B5, target B6 */
        ["B1","B2","B3","B4","B5"].forEach((r,i)=>{
          sheet.setRaw(r, String((i+1)*100));
          sheet.cells[r].readOnly = true;
          sheet.cells[r].classList.add("ve-locked");
        });
        sheet.cells["B6"]?.classList.add("ve-highlight");
        sheet.recalculateAll();
      }
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("B6");
      const val = parseFloat(sheet.getValue("B6"));
      const isFormula = raw.startsWith("=") && raw.toUpperCase().includes("SUM");
      return isFormula && val===1500
        ? { success:true, message:`=SUM(B1:B5) → ${val} 완료!` }
        : { success:false, message:`B6에 =SUM(B1:B5) 를 입력하세요. (현재: '${raw}')` };
    },
  });

  /* ══════════════════════════════
     6. 셀 서식
  ══════════════════════════════ */
  M("lm-format-cell", {
    title: "셀 서식 — 천단위·% ·날짜 형식",
    context: "매출 3200000 을 그냥 두면 읽기 어렵습니다. 3,200,000 으로 표시해야 보고서다운 보고서입니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>Ctrl+1</strong> — 셀 서식 창 열기</li>
        <li><strong>천단위 쉼표</strong> — 홈 탭 → <code>,</code> 버튼 또는 <code>Ctrl+Shift+!</code></li>
        <li><strong>퍼센트</strong> — 홈 탭 → <code>%</code> 또는 <code>Ctrl+Shift+%</code></li>
        <li><strong>날짜 형식</strong> — Ctrl+1 → 날짜 → YYYY-MM-DD 선택</li>
      </ul>`,
    example: "숫자 셀에 서식을 적용하면 표시만 바뀌고 실제 값은 그대로입니다.",
    practiceTitle: "B1 셀에 3200000 입력 후 서식 툴바의 💾/🎨 버튼을 눌러 강조",
    hint: "B1 클릭 → 3200000 입력 → 서식 툴바 🎨 버튼 클릭 (배경색 적용으로 서식 적용 체험)",
    answer: { B1:"3200000" },
    excelOptions: {
      rows:4, cols:4,
      showFormatBar:true,
      initialData:{ A1:"매출금액", A2:"비율", A3:"날짜" },
      locked:["A1","A2","A3"],
      highlight:["B1","B2","B3"],
    },
    onVerify: (sheet) => {
      const b1 = sheet.getValue("B1");
      if (!b1) return { success:false, message:"B1에 3200000 을 입력하세요" };
      const hasFmt = sheet.formats.B1?.bold || sheet.formats.B1?.bg || sheet.formats.B1?.align;
      return hasFmt
        ? { success:true, message:"서식 적용 완료! 실제 엑셀에서는 Ctrl+Shift+! 로 천단위를 적용합니다." }
        : { success:false, message:"B1에 값 입력 후 서식 툴바(B/☰/🎨)를 클릭해보세요" };
    },
  });

  /* ══════════════════════════════
     7. 인쇄 설정
  ══════════════════════════════ */
  M("lm-print-setup", {
    title: "인쇄 설정 — 범위·맞춤·머리글",
    context: "보고서를 인쇄했더니 마지막 열이 잘려서 다음 장에 나왔습니다. 인쇄 전 꼭 확인해야 합니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>Ctrl+P</strong> — 인쇄 미리보기 열기</li>
        <li><strong>인쇄 영역 설정</strong> — 페이지 레이아웃 탭 → 인쇄 영역 설정</li>
        <li><strong>한 페이지에 맞춤</strong> — 페이지 설정 → 크기 조정 → 1페이지×1페이지</li>
        <li><strong>머리글/바닥글</strong> — 삽입 탭 → 머리글 및 바닥글</li>
        <li><strong>반복 행</strong> — 페이지 레이아웃 → 인쇄 제목 → 반복할 행</li>
      </ul>`,
    example: "아래 표를 인쇄한다고 가정하면, A1:D5 를 인쇄 영역으로 설정합니다.",
    practiceTitle: "인쇄 개념 확인 — 아래 퀴즈에 답하세요",
    hint: "인쇄 영역 설정: 범위 선택 → 페이지 레이아웃 → 인쇄 영역 → 인쇄 영역 설정",
    answer: {},
    excelOptions: {
      rows:5, cols:5,
      initialData:{ A1:"부서", B1:"성명", C1:"매출", D1:"목표",
                    A2:"영업", B2:"김민수", C2:"4200", D2:"4000",
                    A3:"마케팅",B3:"이서연",C3:"3800", D3:"4000" },
    },
    onVerify: () => {
      const answer = document.getElementById("print-quiz-ans")?.value.trim().toLowerCase();
      return (answer === "ctrl+p" || answer === "ctrlp")
        ? { success:true, message:"정답! Ctrl+P 로 인쇄 미리보기를 엽니다." }
        : { success:false, message:"인쇄 미리보기 단축키 'Ctrl+P' 를 입력하세요" };
    },
    excelMount: (sheet, mode) => {
      if (mode !== "practice") return;
      setTimeout(() => {
        const mount = sheet.container;
        const qWrap = document.createElement("div");
        qWrap.style.cssText = "margin-top:16px;padding:16px;background:var(--color-bg-secondary);border-radius:12px";
        qWrap.innerHTML = `<p style="font-weight:600;margin-bottom:10px">❓ 인쇄 미리보기를 여는 단축키는?</p>
          <input id="print-quiz-ans" class="practice-area__input" placeholder="예: Ctrl+P" style="max-width:200px">`;
        mount.parentElement.insertBefore(qWrap, mount.nextSibling);
      }, 100);
    },
  });
};
