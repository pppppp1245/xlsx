/**
 * Virtual Excel UI Component
 */
ExcelMaster.createVirtualExcel = (container, options = {}) => {
  const {
    rows = 6,
    cols = 5,
    colHeaders = true,
    rowHeaders = true,
    initialData = {},
    readonly = false,
  } = options;

  const colLabels = Array.from({ length: cols }, (_, i) =>
    String.fromCharCode(65 + i)
  );
  const cells = {};

  const el = typeof container === "string" ? document.querySelector(container) : container;
  if (!el) return null;

  el.classList.add("virtual-excel");
  el.innerHTML = `
    <div class="virtual-excel__toolbar">
      <span class="virtual-excel__toolbar-dot"></span>
      <span class="virtual-excel__toolbar-dot"></span>
      <span class="virtual-excel__toolbar-dot"></span>
      <span style="margin-left:8px">Book1 - Excel Master</span>
    </div>
    <div class="virtual-excel__formula-bar">
      <span class="virtual-excel__cell-ref" id="${el.id || "ve"}-ref">A1</span>
      <input type="text" class="virtual-excel__formula-input" id="${el.id || "ve"}-formula" placeholder="값 또는 수식 입력">
    </div>
    <div class="virtual-excel__grid-wrap">
      <div class="virtual-excel__grid" id="${el.id || "ve"}-grid"></div>
    </div>
  `;

  const grid = el.querySelector(".virtual-excel__grid");
  const formulaInput = el.querySelector(".virtual-excel__formula-input");
  const cellRef = el.querySelector(".virtual-excel__cell-ref");
  let selectedCell = null;

  const gridCols = (rowHeaders ? 1 : 0) + cols;
  grid.style.gridTemplateColumns = `repeat(${gridCols}, auto)`;

  if (colHeaders) {
    if (rowHeaders) {
      const corner = document.createElement("div");
      corner.className = "virtual-excel__cell is-header";
      grid.appendChild(corner);
    }
    colLabels.forEach((label) => {
      const h = document.createElement("div");
      h.className = "virtual-excel__cell is-header";
      h.textContent = label;
      grid.appendChild(h);
    });
  }

  for (let r = 1; r <= rows; r++) {
    if (rowHeaders) {
      const rh = document.createElement("div");
      rh.className = "virtual-excel__cell is-header";
      rh.textContent = r;
      grid.appendChild(rh);
    }
    for (let c = 0; c < cols; c++) {
      const ref = `${colLabels[c]}${r}`;
      const cell = document.createElement("input");
      cell.type = "text";
      cell.className = "virtual-excel__cell";
      cell.dataset.ref = ref;
      cell.value = initialData[ref] || "";
      cells[ref] = cell;

      if (!readonly) {
        cell.addEventListener("focus", () => selectCell(ref));
        cell.addEventListener("input", () => {
          formulaInput.value = cell.value;
        });
      } else {
        cell.readOnly = true;
      }
      grid.appendChild(cell);
    }
  }

  function selectCell(ref) {
    if (selectedCell) selectedCell.classList.remove("is-selected");
    selectedCell = cells[ref];
    selectedCell?.classList.add("is-selected");
    cellRef.textContent = ref;
    formulaInput.value = cells[ref]?.value || "";
  }

  formulaInput.addEventListener("input", () => {
    if (selectedCell) selectedCell.value = formulaInput.value;
  });

  formulaInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && selectedCell) {
      selectedCell.blur();
      e.preventDefault();
    }
  });

  selectCell("A1");

  return {
    getCell(ref) {
      return cells[ref]?.value ?? "";
    },
    setCell(ref, value) {
      if (cells[ref]) cells[ref].value = value;
    },
    getAllCells() {
      const data = {};
      Object.keys(cells).forEach((ref) => {
        data[ref] = cells[ref].value;
      });
      return data;
    },
    validate(expected) {
      let allCorrect = true;
      Object.entries(expected).forEach(([ref, val]) => {
        const cell = cells[ref];
        const match = String(cell?.value).trim() === String(val).trim();
        cell?.classList.toggle("is-correct", match);
        cell?.classList.toggle("is-wrong", !match);
        if (!match) allCorrect = false;
      });
      return allCorrect;
    },
    evaluateFormula(formula) {
      const f = formula.trim().toUpperCase();
      const sumMatch = f.match(/^=SUM\(([A-Z]\d+):([A-Z]\d+)\)$/i);
      if (sumMatch) {
        const [, start, end] = sumMatch;
        const startCol = start.charCodeAt(0) - 65;
        const startRow = parseInt(start.slice(1), 10);
        const endCol = end.charCodeAt(0) - 65;
        const endRow = parseInt(end.slice(1), 10);
        let total = 0;
        for (let r = startRow; r <= endRow; r++) {
          for (let c = startCol; c <= endCol; c++) {
            const ref = `${String.fromCharCode(65 + c)}${r}`;
            total += parseFloat(cells[ref]?.value) || 0;
          }
        }
        return total;
      }
      const vlookupMatch = f.match(/^=VLOOKUP\("([^"]+)",([A-Z]\d+):([A-Z]\d+),(\d+),FALSE\)$/i);
      if (vlookupMatch) {
        return "VLOOKUP 결과";
      }
      return null;
    },
    cells,
    selectCell,
  };
};
