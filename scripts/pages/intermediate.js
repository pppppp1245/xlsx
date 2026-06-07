/**
 * intermediate.js — 8 modules
 */
ExcelMaster.initIntermediate = () => {
  ExcelMaster.recent.add("pages/intermediate.html", "중급");
  const M = (id, cfg) =>
    ExcelMaster.createLearningModule(`#${id}`, { id, pageId:"intermediate", ...cfg });

  /* ── 1. IF ── */
  M("lm-if", {
    title: "IF 함수 — 조건 분기",
    context: "인사팀에서 시험 점수가 60점 이상이면 '합격', 미만이면 '불합격' 이라고 자동 표시해달라고 합니다.",
    explain: `
      <p>형식: <code>=IF(조건, 참일때값, 거짓일때값)</code></p>
      <ul class="learn-list">
        <li>조건: B2>=60 (B2가 60 이상이면)</li>
        <li>중첩 IF: <code>=IF(B2>=90,"A",IF(B2>=80,"B","C"))</code></li>
      </ul>`,
    example: `점수 표에서 C2 에 합격/불합격을 자동 판정합니다.`,
    practiceTitle: `C2에 =IF(B2>=60,"합격","불합격") 입력`,
    hint: `C2 = <code>=IF(B2>=60,"합격","불합격")</code>`,
    answer: { C2:`=IF(B2>=60,"합격","불합격")` },
    excelOptions: {
      rows:6, cols:4,
      initialData:{ A1:"이름",A2:"김민수",A3:"이서연",A4:"박준호",
                    B1:"점수",B2:"72",B3:"45",B4:"88",
                    C1:"판정" },
      locked:["A1","B1","C1","A2","B2","A3","B3","A4","B4"],
      highlight:["C2","C3","C4"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("C2");
      const val = sheet.getValue("C2").toString().trim();
      const ok  = raw.startsWith("=") && raw.toUpperCase().includes("IF") && val==="합격";
      return ok
        ? { success:true, message:`C2="${val}" — IF 함수 완성!` }
        : { success:false, message:`C2에 =IF(B2>=60,"합격","불합격") 입력. 현재: '${raw}'` };
    },
  });

  /* ── 2. SUMIF ── */
  M("lm-sumif", {
    title: "SUMIF / SUMIFS — 조건부 합계",
    context: "팀장: '영업팀 급여 합계만 따로 내줘.' — 부서명이 같은 행의 급여만 더합니다.",
    explain: `
      <p>형식: <code>=SUMIF(범위, 조건, 합계범위)</code></p>
      <ul class="learn-list">
        <li>SUMIF: 조건 1개</li>
        <li>SUMIFS: <code>=SUMIFS(합계범위, 조건범위1, 조건1, ...)</code> 조건 여러 개</li>
      </ul>`,
    example: `B 열 부서 기준으로 C 열 급여 합계`,
    practiceTitle: `E2에 =SUMIF(B2:B6,"영업",C2:C6) 입력`,
    hint: `E2 = <code>=SUMIF(B2:B6,"영업",C2:C6)</code>`,
    answer: { E2:`=SUMIF(B2:B6,"영업",C2:C6)` },
    excelOptions: {
      rows:8, cols:6,
      initialData:{
        A1:"성명",A2:"김민수",A3:"이서연",A4:"박준호",A5:"최유진",A6:"정다은",
        B1:"부서",B2:"영업",B3:"마케팅",B4:"영업",B5:"개발",B6:"마케팅",
        C1:"급여",C2:"3000000",C3:"2800000",C4:"3200000",C5:"3500000",C6:"2900000",
        D1:"기준",D2:"영업",
        E1:"합계",
      },
      locked:["A1","A2","A3","A4","A5","A6","B1","B2","B3","B4","B5","B6",
              "C1","C2","C3","C4","C5","C6","D1","D2","E1"],
      highlight:["E2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("E2").toUpperCase();
      const val = parseFloat(sheet.getValue("E2"));
      const ok  = raw.includes("SUMIF") && Math.abs(val-6200000)<1;
      return ok
        ? { success:true, message:`영업팀 합계 = ${val.toLocaleString()}원` }
        : { success:false, message:`E2에 =SUMIF(B2:B6,"영업",C2:C6) 를 입력하세요. 현재: '${sheet.getRaw("E2")}'` };
    },
  });

  /* ── 3. COUNTIF ── */
  M("lm-countif", {
    title: "COUNTIF / COUNTIFS — 조건부 개수",
    context: "인사팀: '합격자가 몇 명이야?' — 판정 열에서 '합격' 문자가 있는 셀만 셉니다.",
    explain: `
      <p>형식: <code>=COUNTIF(범위, 조건)</code></p>
      <ul class="learn-list">
        <li>숫자 조건: <code>">=80"</code></li>
        <li>텍스트 조건: <code>"합격"</code></li>
        <li>COUNTIFS: 복수 조건</li>
      </ul>`,
    example: `C열에서 '합격' 문자 셀 개수 세기`,
    practiceTitle: `E2에 =COUNTIF(C2:C6,"합격") 입력`,
    hint: `E2 = <code>=COUNTIF(C2:C6,"합격")</code>`,
    answer: { E2:`=COUNTIF(C2:C6,"합격")` },
    excelOptions: {
      rows:8, cols:6,
      initialData:{
        A1:"이름",A2:"김민수",A3:"이서연",A4:"박준호",A5:"최유진",A6:"정다은",
        B1:"점수",B2:"78",B3:"45",B4:"88",B5:"91",B6:"52",
        C1:"판정",C2:"합격",C3:"불합격",C4:"합격",C5:"합격",C6:"불합격",
        D1:"항목",D2:"합격 인원",
        E1:"결과",
      },
      locked:["A1","A2","A3","A4","A5","A6","B1","B2","B3","B4","B5","B6",
              "C1","C2","C3","C4","C5","C6","D1","D2","E1"],
      highlight:["E2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("E2").toUpperCase();
      const val = parseFloat(sheet.getValue("E2"));
      const ok  = raw.includes("COUNTIF") && val===3;
      return ok
        ? { success:true, message:`합격 인원 = ${val}명` }
        : { success:false, message:`E2에 =COUNTIF(C2:C6,"합격") 입력. 현재: '${sheet.getRaw("E2")}'` };
    },
  });

  /* ── 4. TEXT functions ── */
  M("lm-text-func", {
    title: "텍스트 함수 — LEFT, RIGHT, MID, &",
    context: "사원번호 'EMP-2024-001' 에서 연도만 뽑거나, 이름과 부서를 합쳐서 표시해야 합니다.",
    explain: `
      <ul class="learn-list">
        <li><code>=LEFT(A1, 3)</code> — 왼쪽 3글자</li>
        <li><code>=RIGHT(A1, 3)</code> — 오른쪽 3글자</li>
        <li><code>=MID(A1, 5, 4)</code> — 5번째부터 4글자</li>
        <li><code>=LEN(A1)</code> — 전체 문자 길이</li>
        <li><code>=TRIM(A1)</code> — 앞뒤 공백 제거</li>
        <li><code>=A1&" "&B1</code> 또는 <code>=CONCAT(A1," ",B1)</code></li>
      </ul>`,
    example: `A2에 "EMP-2024-001" → MID로 연도 추출`,
    practiceTitle: `D2에 =A2&" "&B2 (이름+부서 합치기) 입력`,
    hint: `D2 = <code>=A2&" "&B2</code>  또는  <code>=CONCAT(A2," ",B2)</code>`,
    answer: { D2:`=A2&" "&B2` },
    excelOptions: {
      rows:5, cols:5,
      initialData:{
        A1:"이름",A2:"김민수",A3:"이서연",
        B1:"부서",B2:"영업",B3:"마케팅",
        C1:"사원번호",C2:"EMP-2024-001",C3:"EMP-2023-015",
        D1:"이름+부서",
      },
      locked:["A1","A2","A3","B1","B2","B3","C1","C2","C3","D1"],
      highlight:["D2"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("D2");
      const val = sheet.getValue("D2").toString();
      const ok  = val.includes("김민수") && val.includes("영업");
      return ok
        ? { success:true, message:`결과: "${val}"` }
        : { success:false, message:`D2에 =A2&" "&B2 를 입력하세요. 결과는 "김민수 영업" 이어야 합니다.` };
    },
  });

  /* ── 5. DATE functions ── */
  M("lm-date-func", {
    title: "날짜 함수 — TODAY, DATEDIF, YEAR",
    context: "인사팀: '각 직원의 근속연수를 자동으로 계산해줘.' — 입사일과 오늘 날짜를 이용합니다.",
    explain: `
      <ul class="learn-list">
        <li><code>=TODAY()</code> — 오늘 날짜</li>
        <li><code>=NOW()</code> — 현재 날짜+시간</li>
        <li><code>=YEAR(A1)</code> / <code>=MONTH(A1)</code> / <code>=DAY(A1)</code></li>
        <li><code>=DATEDIF(시작일, 종료일, "Y")</code> — 두 날짜 사이 연수</li>
        <li><code>=Ctrl+;</code> — 오늘 날짜 입력 단축키</li>
      </ul>`,
    example: `입사일 B2, 오늘 TODAY(), DATEDIF 로 근속년수 계산`,
    practiceTitle: `C2에 =DATEDIF(B2,TODAY(),"Y")&"년" 입력`,
    hint: `C2 = <code>=DATEDIF(B2,TODAY(),"Y")&"년"</code>`,
    answer: { C2:`=DATEDIF(B2,TODAY(),"Y")&"년"` },
    excelOptions: {
      rows:5, cols:4,
      initialData:{
        A1:"이름",A2:"김민수",A3:"이서연",
        B1:"입사일",B2:"2020-03-02",B3:"2022-07-15",
        C1:"근속연수",
      },
      locked:["A1","A2","A3","B1","B2","B3","C1"],
      highlight:["C2","C3"],
    },
    onVerify: (sheet) => {
      const raw = sheet.getRaw("C2").toUpperCase();
      const ok  = raw.includes("DATEDIF") && raw.includes("TODAY");
      return ok
        ? { success:true, message:`근속연수 수식 완성! 결과: ${sheet.getValue("C2")}` }
        : { success:false, message:`C2에 =DATEDIF(B2,TODAY(),"Y")&"년" 을 입력하세요.` };
    },
  });

  /* ── 6. 조건부 서식 ── */
  M("lm-conditional", {
    title: "조건부 서식 — 목표 미달 빨간색",
    context: "매출 보고서에서 목표보다 낮은 수치를 자동으로 빨간색으로 강조합니다.",
    explain: `
      <ul class="learn-list">
        <li>홈 탭 → <strong>조건부 서식</strong> → 셀 강조 규칙</li>
        <li>값 기준 색상, 데이터 막대, 상위/하위 N%</li>
        <li>새 규칙 → 수식 사용: <code>=B2&lt;C2</code> (실적 &lt; 목표)</li>
      </ul>`,
    example: `실적이 목표보다 낮은 셀(B열)을 강조 → 배경색으로 시뮬레이션`,
    practiceTitle: `B2 셀 선택 → 서식 툴바 🎨 색상 버튼 클릭 (목표 미달을 시각적으로 표현)`,
    hint: `B2 클릭 → 서식 툴바 🎨 클릭 → 배경색 적용 (실제 엑셀에서는 조건부 서식으로 자동 적용)`,
    answer: {},
    excelOptions: {
      rows:5, cols:4,
      showFormatBar:true,
      initialData:{
        A1:"부서",A2:"영업",A3:"마케팅",A4:"개발",
        B1:"실적",B2:"3800",B3:"4200",B4:"2900",
        C1:"목표",C2:"4000",C3:"4000",C4:"3500",
      },
      locked:["A1","A2","A3","A4","B1","C1"],
      highlight:["B2","B4"],
    },
    onVerify: (sheet) => {
      const b2fmt = sheet.formats.B2 || {};
      const b4fmt = sheet.formats.B4 || {};
      return (b2fmt.bg || b4fmt.bg)
        ? { success:true, message:"서식 적용 완료! 실제 엑셀에서는 조건부 서식으로 자동화합니다." }
        : { success:false, message:"B2 또는 B4 셀에 배경색(🎨)을 적용하세요" };
    },
  });

  /* ── 7. 데이터 유효성 ── */
  M("lm-data-valid", {
    title: "데이터 유효성 검사 — 드롭다운 목록",
    context: "직원 명단에서 부서명이 제각각 입력됩니다. 드롭다운 목록으로 통일합니다.",
    explain: `
      <ul class="learn-list">
        <li>데이터 탭 → <strong>데이터 유효성 검사</strong></li>
        <li>목록: 영업,마케팅,개발,기획 입력</li>
        <li>오류 알림으로 잘못된 입력 차단</li>
      </ul>`,
    example: `B열을 유효성 검사 목록으로 설정하면 드롭다운이 생깁니다.`,
    practiceTitle: `B2에 "영업" 을 입력하세요 (허용된 부서명)`,
    hint: `B2에 허용된 부서명 중 하나(영업, 마케팅, 개발, 기획)를 입력하세요`,
    answer: { B2:"영업" },
    excelOptions: {
      rows:5, cols:4,
      initialData:{
        A1:"이름",A2:"김민수",A3:"이서연",
        B1:"부서(영업/마케팅/개발/기획)",
      },
      locked:["A1","A2","A3","B1"],
      highlight:["B2","B3"],
    },
    onVerify: (sheet) => {
      const b2 = sheet.getValue("B2").toString().trim();
      const allowed = ["영업","마케팅","개발","기획"];
      return allowed.includes(b2)
        ? { success:true, message:`"${b2}" 입력 완료! 유효한 부서명입니다.` }
        : { success:false, message:`B2에 영업/마케팅/개발/기획 중 하나를 입력하세요. (현재: "${b2}")` };
    },
  });

  /* ── 8. 정렬 & 필터 ── */
  M("lm-sort-filter", {
    title: "정렬 & 필터",
    context: "팀장: '매출 높은 순으로 정렬하고, 영업팀만 보여줘.' — 두 가지 기능의 핵심입니다.",
    explain: `
      <ul class="learn-list">
        <li><strong>Ctrl+Shift+L</strong> — 필터 버튼 토글</li>
        <li>정렬: 데이터 탭 → 정렬 (오름차순/내림차순)</li>
        <li>필터: 헤더 드롭다운 → 조건 선택</li>
        <li>색상 필터: 배경색 기준으로 행 필터링</li>
      </ul>`,
    example: `아래 표에서 필터 버튼(🔽 필터)을 클릭해보세요.`,
    practiceTitle: `🔽 필터 버튼을 클릭해 필터를 활성화하세요`,
    hint: `가상 엑셀 상단의 '🔽 필터' 버튼을 클릭하세요`,
    answer: {},
    excelOptions: {
      rows:6, cols:5,
      showFilter:true,
      initialData:{
        A1:"이름",A2:"김민수",A3:"이서연",A4:"박준호",A5:"최유진",
        B1:"부서",B2:"영업",B3:"마케팅",B4:"영업",B5:"개발",
        C1:"매출",C2:"4200",C3:"3800",C4:"5100",C5:"3200",
      },
    },
    onVerify: (sheet) => {
      return sheet.filterActive
        ? { success:true, message:"필터 활성화 완료! 실제 엑셀에서는 드롭다운으로 조건 필터링합니다." }
        : { success:false, message:"'🔽 필터' 버튼을 클릭해 필터를 켜세요" };
    },
  });
};
