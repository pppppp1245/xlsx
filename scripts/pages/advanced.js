/**
 * advanced.js — 8 modules
 */
ExcelMaster.initAdvanced = () => {
  ExcelMaster.recent.add("pages/advanced.html", "고급");
  const M = (id, cfg) =>
    ExcelMaster.createLearningModule(`#${id}`, { id, pageId:"advanced", ...cfg });

  /* ── 1. VLOOKUP ── */
  M("lm-vlookup", {
    title: "VLOOKUP — 사원번호로 정보 자동 조회",
    context: "급여 파일에서 사원번호만 입력하면 이름·부서·직급이 자동으로 채워지게 합니다.",
    explain: `
      <p>형식: <code>=VLOOKUP(찾을값, 테이블범위, 열번호, FALSE)</code></p>
      <ul class="learn-list">
        <li>FALSE = 정확히 일치 (실무 기본)</li>
        <li>TRUE = 근사값 (정렬된 숫자 범위에서만)</li>
        <li>열번호: 테이블 첫 열=1, 두 번째=2…</li>
        <li>한계: 첫 열 오른쪽 방향만 조회</li>
      </ul>`,
    example: `D열에 사원번호 입력 → VLOOKUP으로 이름·부서 자동 조회`,
    practiceTitle: `E2에 =VLOOKUP(D2,A2:C5,2,FALSE) 입력 (이름 조회)`,
    hint: `E2 = <code>=VLOOKUP(D2,A2:C5,2,FALSE)</code>`,
    answer: { E2:`=VLOOKUP(D2,A2:C5,2,FALSE)` },
    excelOptions: {
      rows:7, cols:6,
      initialData:{
        A1:"사원번호",A2:"EMP001",A3:"EMP002",A4:"EMP003",A5:"EMP004",
        B1:"이름",B2:"김민수",B3:"이서연",B4:"박준호",B5:"최유진",
        C1:"부서",C2:"영업",C3:"마케팅",C4:"개발",C5:"기획",
        D1:"조회번호",D2:"EMP003",
        E1:"이름",
      },
      locked:["A1","A2","A3","A4","A5","B1","B2","B3","B4","B5",
              "C1","C2","C3","C4","C5","D1","D2","E1"],
      highlight:["E2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("E2").toUpperCase();
      const val = sheet.getValue("E2").toString().trim();
      const ok  = raw.includes("VLOOKUP") && val==="박준호";
      return ok
        ? { success:true, message:`EMP003 → "${val}" 조회 성공!` }
        : { success:false, message:`E2에 =VLOOKUP(D2,A2:C5,2,FALSE) 입력. (현재 결과: "${val}")` };
    },
  });

  /* ── 2. INDEX+MATCH ── */
  M("lm-index-match", {
    title: "INDEX+MATCH — VLOOKUP 한계 극복",
    context: "제품명으로 제품코드를 조회해야 합니다. VLOOKUP은 왼쪽 열을 못 찾으므로 INDEX+MATCH 사용.",
    explain: `
      <p><code>=INDEX(반환열, MATCH(찾을값, 찾을열, 0))</code></p>
      <ul class="learn-list">
        <li>MATCH: 찾을값의 위치(행번호) 반환</li>
        <li>INDEX: 그 위치에서 다른 열의 값 반환</li>
        <li>왼쪽 열 조회 가능, 열 삽입에도 안전</li>
      </ul>`,
    example: `E2에 INDEX+MATCH 조합으로 제품코드 역방향 조회`,
    practiceTitle: `F2에 =INDEX(A2:A5, MATCH(E2, B2:B5, 0)) 입력`,
    hint: `F2 = <code>=INDEX(A2:A5,MATCH(E2,B2:B5,0))</code>`,
    answer: { F2:`=INDEX(A2:A5,MATCH(E2,B2:B5,0))` },
    excelOptions: {
      rows:7, cols:7,
      initialData:{
        A1:"제품코드",A2:"P001",A3:"P002",A4:"P003",A5:"P004",
        B1:"제품명",B2:"노트북",B3:"모니터",B4:"키보드",B5:"마우스",
        C1:"단가",C2:"1200000",C3:"350000",C4:"89000",C5:"45000",
        E1:"찾을제품",E2:"키보드",
        F1:"코드",
      },
      locked:["A1","A2","A3","A4","A5","B1","B2","B3","B4","B5",
              "C1","C2","C3","C4","C5","E1","E2","F1"],
      highlight:["F2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("F2").toUpperCase();
      const val = sheet.getValue("F2").toString().trim();
      const ok  = raw.includes("INDEX") && raw.includes("MATCH") && val==="P003";
      return ok
        ? { success:true, message:`"키보드" → 코드 "${val}" 조회 성공!` }
        : { success:false, message:`F2에 =INDEX(A2:A5,MATCH(E2,B2:B5,0)) 입력. (현재: "${val}")` };
    },
  });

  /* ── 3. PIVOT ── */
  M("lm-pivot", {
    title: "피벗 테이블 — 월별/부서별 매출 집계",
    context: "매출 원본 데이터가 수백 행 있습니다. 부서별 합계를 3초 만에 만드는 방법이 피벗입니다.",
    explain: `
      <ul class="learn-list">
        <li>삽입 탭 → <strong>피벗 테이블</strong></li>
        <li>행 필드 = 월 / 열 필드 = 부서 / 값 필드 = 매출(합계)</li>
        <li>슬라이서로 대화형 필터 추가 가능</li>
        <li>데이터 변경 후 새로고침 필요 (Ctrl+Alt+F5)</li>
      </ul>`,
    example: `아래 데이터로 부서별 매출 합계를 SUMIF 로 시뮬레이션합니다.`,
    practiceTitle: `F2에 =SUMIF(B2:B7,"영업",C2:C7) 입력 (피벗 집계 시뮬레이션)`,
    hint: `F2 = <code>=SUMIF(B2:B7,"영업",C2:C7)</code>`,
    answer: { F2:`=SUMIF(B2:B7,"영업",C2:C7)` },
    excelOptions: {
      rows:9, cols:7,
      initialData:{
        A1:"월",A2:"1월",A3:"1월",A4:"2월",A5:"2월",A6:"3월",A7:"3월",
        B1:"부서",B2:"영업",B3:"마케팅",B4:"영업",B5:"마케팅",B6:"영업",B7:"마케팅",
        C1:"매출",C2:"42",C3:"28",C4:"51",C5:"33",C6:"46",C7:"35",
        E1:"부서",E2:"영업",E3:"마케팅",
        F1:"합계",
      },
      locked:["A1","A2","A3","A4","A5","A6","A7","B1","B2","B3","B4","B5","B6","B7",
              "C1","C2","C3","C4","C5","C6","C7","E1","E2","E3","F1"],
      highlight:["F2","F3"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("F2").toUpperCase();
      const val = parseFloat(sheet.getValue("F2"));
      const ok  = raw.includes("SUMIF") && Math.abs(val-139)<1;
      return ok
        ? { success:true, message:`영업팀 합계 = ${val} (백만원)` }
        : { success:false, message:`F2에 =SUMIF(B2:B7,"영업",C2:C7) 입력.` };
    },
  });

  /* ── 4. PIVOT CHART ── */
  M("lm-pivot-chart", {
    title: "피벗 차트 — 동적 차트",
    context: "피벗 테이블 옆에 차트를 연결하면 슬라이서를 바꿀 때마다 차트도 바뀝니다.",
    explain: `
      <ul class="learn-list">
        <li>피벗 테이블 선택 → 삽입 → <strong>피벗 차트</strong></li>
        <li>막대형, 꺾은선형, 원형 선택 가능</li>
        <li>슬라이서 삽입으로 대화형 대시보드 완성</li>
      </ul>`,
    example: `막대그래프로 부서별 매출 비교 (시뮬레이션)`,
    practiceTitle: `D2에 =SUMIF(A:A,"영업",B:B) 입력 → 차트 데이터 준비`,
    hint: `D2 = <code>=SUMIF(A:A,"영업",B:B)</code>`,
    answer: { D2:`=SUMIF(A:A,"영업",B:B)` },
    excelOptions: {
      rows:5, cols:5,
      initialData:{
        A1:"부서",A2:"영업",A3:"마케팅",A4:"개발",
        B1:"매출",B2:"139",B3:"96",B4:"85",
        C1:"차트데이터",D1:"영업합계",
      },
      locked:["A1","A2","A3","A4","B1","B2","B3","B4","C1","D1"],
      highlight:["D2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("D2").toUpperCase();
      const ok  = raw.includes("SUMIF");
      return ok
        ? { success:true, message:"SUMIF 차트 데이터 준비 완료!" }
        : { success:false, message:`D2에 =SUMIF(A:A,"영업",B:B) 입력` };
    },
  });

  /* ── 5. 배열수식 SUMPRODUCT ── */
  M("lm-array-formula", {
    title: "배열수식 — SUMPRODUCT 단가×수량",
    context: "견적서에서 모든 행의 단가×수량 합계를 한 번에 계산해야 합니다.",
    explain: `
      <p><code>=SUMPRODUCT(배열1, 배열2)</code></p>
      <ul class="learn-list">
        <li>단가×수량 총합: <code>=SUMPRODUCT(C2:C5, D2:D5)</code></li>
        <li>배열 수식: <code>=SUM(C2:C5*D2:D5)</code> → Ctrl+Shift+Enter</li>
        <li>SUMPRODUCT는 일반 Enter로 입력 가능</li>
      </ul>`,
    example: `C열=단가, D열=수량 → E2에 총 금액 합계`,
    practiceTitle: `E2에 =SUMPRODUCT(C2:C5,D2:D5) 입력`,
    hint: `E2 = <code>=SUMPRODUCT(C2:C5,D2:D5)</code>`,
    answer: { E2:`=SUMPRODUCT(C2:C5,D2:D5)` },
    excelOptions: {
      rows:7, cols:6,
      initialData:{
        A1:"품목",A2:"노트북",A3:"모니터",A4:"키보드",A5:"마우스",
        B1:"규격",B2:"14인치",B3:"27인치",B4:"기계식",B5:"무선",
        C1:"단가",C2:"1200000",C3:"350000",C4:"89000",C5:"45000",
        D1:"수량",D2:"3",D3:"5",D4:"10",D5:"10",
        E1:"총 금액",
      },
      locked:["A1","A2","A3","A4","A5","B1","B2","B3","B4","B5",
              "C1","C2","C3","C4","C5","D1","D2","D3","D4","D5","E1"],
      highlight:["E2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("E2").toUpperCase();
      const ok  = raw.includes("SUMPRODUCT");
      return ok
        ? { success:true, message:`총 금액 = ${parseInt(sheet.getValue("E2")).toLocaleString()}원` }
        : { success:false, message:`E2에 =SUMPRODUCT(C2:C5,D2:D5) 입력` };
    },
  });

  /* ── 6. IFERROR ── */
  M("lm-iferror", {
    title: "IFERROR / IFNA — 오류 처리",
    context: "VLOOKUP에서 조회 값이 없으면 #N/A 오류가 표시됩니다. 보고서에 오류가 표시되면 곤란합니다.",
    explain: `
      <p><code>=IFERROR(수식, 오류시표시값)</code></p>
      <ul class="learn-list">
        <li><code>=IFERROR(VLOOKUP(...), "없음")</code></li>
        <li><code>=IFNA(VLOOKUP(...), "미등록")</code> — #N/A 만 처리</li>
        <li>0으로 처리: <code>=IFERROR(수식, 0)</code></li>
      </ul>`,
    example: `VLOOKUP 결과가 없으면 "없음" 표시`,
    practiceTitle: `E2에 =IFERROR(VLOOKUP(D2,A2:B5,2,FALSE),"없음") 입력`,
    hint: `E2 = <code>=IFERROR(VLOOKUP(D2,A2:B5,2,FALSE),"없음")</code>`,
    answer: { E2:`=IFERROR(VLOOKUP(D2,A2:B5,2,FALSE),"없음")` },
    excelOptions: {
      rows:7, cols:6,
      initialData:{
        A1:"코드",A2:"P001",A3:"P002",A4:"P003",
        B1:"제품명",B2:"노트북",B3:"모니터",B4:"키보드",
        D1:"조회코드",D2:"P999",
        E1:"결과",
      },
      locked:["A1","A2","A3","A4","B1","B2","B3","B4","D1","D2","E1"],
      highlight:["E2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("E2").toUpperCase();
      const val = sheet.getValue("E2").toString().trim();
      const ok  = raw.includes("IFERROR") && val==="없음";
      return ok
        ? { success:true, message:`P999 조회 → "${val}" 오류 처리 완료!` }
        : { success:false, message:`E2에 IFERROR로 감싼 VLOOKUP 수식 입력. (현재 결과: "${val}")` };
    },
  });

  /* ── 7. 이름 정의 ── */
  M("lm-named-range", {
    title: "이름 정의 — 범위에 이름 지정",
    context: "=SUM(C2:C100) 보다 =SUM(매출) 이 훨씬 읽기 쉽고 유지보수가 쉽습니다.",
    explain: `
      <ul class="learn-list">
        <li>이름 상자(좌상단)에서 직접 이름 입력</li>
        <li>수식 탭 → <strong>이름 정의</strong> 대화상자</li>
        <li>수식에서 =SUM(매출) 처럼 사용</li>
        <li>이름 관리자로 편집/삭제</li>
      </ul>`,
    example: `B2:B6 범위에 "매출" 이름을 정의하고 SUM(매출) 으로 합계를 구합니다.`,
    practiceTitle: `C1에 =SUM(B2:B6) 입력 (이름 정의 후에는 =SUM(매출) 으로 바꿀 수 있음)`,
    hint: `C1 = <code>=SUM(B2:B6)</code>`,
    answer: { C1:`=SUM(B2:B6)` },
    excelOptions: {
      rows:7, cols:4,
      initialData:{
        A1:"월",A2:"1월",A3:"2월",A4:"3월",A5:"4월",A6:"5월",
        B1:"매출",B2:"420",B3:"385",B4:"510",B5:"460",B6:"395",
        C1:"합계",
      },
      locked:["A1","A2","A3","A4","A5","A6","B1","B2","B3","B4","B5","B6"],
      highlight:["C1"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("C1").toUpperCase();
      const val = parseFloat(sheet.getValue("C1"));
      const ok  = raw.includes("SUM") && Math.abs(val-2170)<1;
      return ok
        ? { success:true, message:`합계 = ${val} (실제엑셀에서는 이름 정의 후 =SUM(매출) 사용)` }
        : { success:false, message:`C1에 =SUM(B2:B6) 입력` };
    },
  });

  /* ── 8. 데이터 표 (What-If) ── */
  M("lm-data-table", {
    title: "데이터 표 — What-If 민감도 분석",
    context: "금리가 바뀔 때 월 납입금이 어떻게 변하는지 한 번에 확인하고 싶을 때 사용합니다.",
    explain: `
      <ul class="learn-list">
        <li>데이터 탭 → <strong>What-If 분석</strong> → 데이터 표</li>
        <li>행 입력 셀 / 열 입력 셀에 변수 셀 지정</li>
        <li>시나리오 분석, 목표값 찾기도 같이 활용</li>
      </ul>`,
    example: `단가가 달라질 때 수익이 어떻게 변하는지 계산`,
    practiceTitle: `B5에 =B2*B3 수식 입력 (단가×수량 = 매출)`,
    hint: `B5 = <code>=B2*B3</code>  (What-If 분석의 기반 수식)`,
    answer: { B5:`=B2*B3` },
    excelOptions: {
      rows:7, cols:5,
      initialData:{
        A2:"단가",B2:"1000",
        A3:"수량",B3:"500",
        A5:"매출",
        A1:"What-If 분석 기초",
      },
      locked:["A1","A2","A3","A4","A5","B2","B3"],
      highlight:["B5"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("B5");
      const val = parseFloat(sheet.getValue("B5"));
      const ok  = raw.startsWith("=") && Math.abs(val-500000)<1;
      return ok
        ? { success:true, message:`단가 1000 × 수량 500 = ${val.toLocaleString()}` }
        : { success:false, message:`B5에 =B2*B3 입력` };
    },
  });
};
