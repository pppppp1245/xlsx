/**
 * Virtual Excel Engine - Full interactive spreadsheet
 */
class VirtualExcelEngine {
  constructor(container, options = {}) {
    this.container = typeof container === "string" ? document.querySelector(container) : container;
    this.options = {
      rows: 8,
      cols: 6,
      title: "Book1 - Excel Master",
      showFormatBar: true,
      showFilter: false,
      initialData: {},
      initialFormulas: {},
      initialFormats: {},
      onCellSelect: null,
      onChange: null,
      ...options,
    };
    this.id = this.container.id || `ve-${Date.now()}`;
    this.raw = {};
    this.formats = { ...this.options.initialFormats };
    this.cells = {};
    this.selectedRef = "A1";
    this.filterActive = false;
    this.hiddenRows = new Set();
    this._build();
    this._bindFormatBar();
    Object.entries(this.options.initialData).forEach(([ref, v]) => this.setRaw(ref, v));
    Object.entries(this.options.initialFormulas).forEach(([ref, f]) => this.setRaw(ref, f));
    this.recalculateAll();
    this.selectCell("A1");
  }

  colLabels(n) {
    return Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  }

  _build() {
    const { rows, cols, title, showFormatBar, showFilter } = this.options;
    this.colLabelsArr = this.colLabels(cols);

    this.container.classList.add("virtual-excel", "ve-engine");
    this.container.innerHTML = `
      <div class="virtual-excel__toolbar">
        <span class="virtual-excel__toolbar-dot"></span>
        <span class="virtual-excel__toolbar-dot"></span>
        <span class="virtual-excel__toolbar-dot"></span>
        <span class="ve-title">${title}</span>
        ${showFilter ? '<button type="button" class="ve-filter-btn btn btn--sm" title="Ctrl+Shift+L">🔽 필터</button>' : ""}
      </div>
      ${showFormatBar ? `
      <div class="ve-format-bar">
        <button type="button" class="ve-fmt-btn" data-fmt="bold" title="굵게"><b>B</b></button>
        <button type="button" class="ve-fmt-btn" data-fmt="center" title="가운데 정렬">☰</button>
        <button type="button" class="ve-fmt-btn" data-fmt="color" data-color="#fef08a" title="배경색">🎨</button>
        <button type="button" class="ve-fmt-btn" data-fmt="save" title="저장">💾 저장</button>
      </div>` : ""}
      <div class="virtual-excel__formula-bar">
        <span class="virtual-excel__cell-ref ve-cell-ref">A1</span>
        <input type="text" class="virtual-excel__formula-input ve-formula-input" placeholder="값 또는 =수식 입력 후 Enter">
        <span class="ve-result-badge"></span>
      </div>
      <div class="ve-guide" hidden></div>
      <div class="virtual-excel__grid-wrap">
        <div class="virtual-excel__grid ve-grid"></div>
      </div>
      <div class="ve-fill-handle" hidden title="드래그하여 자동 채우기"></div>
    `;

    this.grid = this.container.querySelector(".ve-grid");
    this.formulaInput = this.container.querySelector(".ve-formula-input");
    this.cellRefEl = this.container.querySelector(".ve-cell-ref");
    this.guideEl = this.container.querySelector(".ve-guide");
    this.resultBadge = this.container.querySelector(".ve-result-badge");
    this.fillHandle = this.container.querySelector(".ve-fill-handle");

    const gridCols = 1 + cols;
    this.grid.style.gridTemplateColumns = `40px repeat(${cols}, minmax(80px, 1fr))`;

    const corner = document.createElement("div");
    corner.className = "virtual-excel__cell is-header";
    this.grid.appendChild(corner);

    this.colLabelsArr.forEach((label) => {
      const h = document.createElement("div");
      h.className = "virtual-excel__cell is-header ve-col-header";
      h.textContent = label;
      h.dataset.col = label;
      this.grid.appendChild(h);
    });

    for (let r = 1; r <= rows; r++) {
      const rh = document.createElement("div");
      rh.className = "virtual-excel__cell is-header";
      rh.textContent = r;
      rh.dataset.row = r;
      this.grid.appendChild(rh);

      for (let c = 0; c < cols; c++) {
        const ref = `${this.colLabelsArr[c]}${r}`;
        const wrap = document.createElement("div");
        wrap.className = "ve-cell-wrap";
        wrap.dataset.ref = ref;

        const cell = document.createElement("input");
        cell.type = "text";
        cell.className = "virtual-excel__cell ve-cell";
        cell.dataset.ref = ref;
        cell.addEventListener("focus", () => {
          this.selectCell(ref);
          cell.value = this.raw[ref] ?? "";
        });
        cell.addEventListener("input", () => {
          this.raw[ref] = cell.value;
          this.formulaInput.value = cell.value;
        });
        cell.addEventListener("keydown", (e) => {
          if (e.key === "Enter") this.commitCell(ref);
        });
        cell.addEventListener("blur", () => this.commitCell(ref));

        wrap.appendChild(cell);
        this.cells[ref] = cell;
        this.grid.appendChild(wrap);
      }
    }

    this.formulaInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        this.setRaw(this.selectedRef, this.formulaInput.value);
        this.commitCell(this.selectedRef);
      }
    });

    this.container.querySelector(".ve-filter-btn")?.addEventListener("click", () => this.toggleFilter());
    this._initFillHandle();
  }

  _bindFormatBar() {
    this.container.querySelectorAll(".ve-fmt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fmt = btn.dataset.fmt;
        if (fmt === "bold") this.applyFormat("bold");
        if (fmt === "center") this.applyFormat("align", "center");
        if (fmt === "color") this.applyFormat("bg", btn.dataset.color);
        if (fmt === "save") {
          ExcelMaster.toast("파일이 저장되었습니다 (시뮬레이션)", "success");
          this.container.classList.add("ve-saved-flash");
          setTimeout(() => this.container.classList.remove("ve-saved-flash"), 600);
        }
      });
    });
  }

  getValue(ref) {
    const raw = this.raw[ref];
    if (raw && String(raw).startsWith("=")) {
      const { value } = FormulaEngine.eval(raw, (r) => this.getValue(r), (r) => this.raw[r]);
      return value;
    }
    return raw ?? "";
  }

  getRaw(ref) {
    return this.raw[ref] ?? "";
  }

  setRaw(ref, value) {
    this.raw[ref] = value;
    if (this.cells[ref]) {
      this._updateDisplay(ref);
      if (this.selectedRef === ref) this.formulaInput.value = value;
    }
    this.options.onChange?.(ref, value, this);
  }

  _updateDisplay(ref) {
    const cell = this.cells[ref];
    if (!cell) return;
    const raw = this.raw[ref];
    if (raw && String(raw).startsWith("=")) {
      const { value } = FormulaEngine.eval(raw, (r) => this.getValue(r), (r) => this.raw[r]);
      cell.value = value;
      cell.dataset.computed = value;
      cell.title = `${raw} → ${value}`;
    } else {
      cell.value = raw ?? "";
      delete cell.dataset.computed;
      cell.title = "";
    }
    this._applyCellFormat(ref);
  }

  _applyCellFormat(ref) {
    const cell = this.cells[ref];
    const fmt = this.formats[ref] || {};
    cell.style.fontWeight = fmt.bold ? "700" : "";
    cell.style.textAlign = fmt.align || "";
    cell.style.background = fmt.bg || "";
  }

  applyFormat(type, value) {
    if (!this.selectedRef) return;
    if (!this.formats[this.selectedRef]) this.formats[this.selectedRef] = {};
    if (type === "bold") this.formats[this.selectedRef].bold = !this.formats[this.selectedRef].bold;
    if (type === "align") this.formats[this.selectedRef].align = value;
    if (type === "bg") this.formats[this.selectedRef].bg = value;
    this._applyCellFormat(this.selectedRef);
    this.options.onChange?.(this.selectedRef, this.raw[this.selectedRef], this);
  }

  commitCell(ref) {
    const val = this.formulaInput.value;
    this.setRaw(ref, val);
    this.recalculateAll();
    if (val.startsWith("=")) {
      const result = this.getValue(ref);
      this.resultBadge.textContent = `결과: ${result}`;
      this.resultBadge.classList.add("is-visible");
    } else {
      this.resultBadge.classList.remove("is-visible");
    }
  }

  recalculateAll() {
    Object.keys(this.cells).forEach((ref) => this._updateDisplay(ref));
  }

  selectCell(ref) {
    Object.values(this.cells).forEach((c) => c.classList.remove("is-selected"));
    this.cells[ref]?.classList.add("is-selected");
    this.selectedRef = ref;
    this.cellRefEl.textContent = ref;
    this.formulaInput.value = this.raw[ref] ?? "";
    this._positionFillHandle(ref);
    this.options.onCellSelect?.(ref, this);
  }

  showGuide(message, targetRef) {
    this.guideEl.hidden = false;
    this.guideEl.textContent = message;
    if (targetRef) {
      this.cells[targetRef]?.classList.add("ve-guide-target");
      setTimeout(() => this.cells[targetRef]?.classList.remove("ve-guide-target"), 2000);
    }
  }

  hideGuide() {
    this.guideEl.hidden = true;
  }

  toggleFilter() {
    this.filterActive = !this.filterActive;
    this.container.querySelectorAll(".ve-col-header").forEach((h) => {
      h.classList.toggle("ve-filter-active", this.filterActive);
    });
    this.container.querySelector(".ve-filter-btn")?.classList.toggle("is-active", this.filterActive);
    ExcelMaster.toast(this.filterActive ? "필터가 적용되었습니다" : "필터가 해제되었습니다", "success");
  }

  autoSum(targetRef, range) {
    this.selectCell(targetRef);
    const formula = `=SUM(${range})`;
    this.setRaw(targetRef, formula);
    this.formulaInput.value = formula;
    this.commitCell(targetRef);
    return this.getValue(targetRef);
  }

  validateCells(expected) {
    let ok = true;
    Object.entries(expected).forEach(([ref, expectedVal]) => {
      const cell = this.cells[ref];
      const raw = this.getRaw(ref);
      const computed = this.getValue(ref);
      let match = false;
      if (String(expectedVal).startsWith("=")) {
        match = FormulaEngine.formulasMatch(raw, expectedVal);
      } else {
        match = String(computed).trim() === String(expectedVal).trim() ||
                String(raw).trim() === String(expectedVal).trim();
      }
      cell?.classList.toggle("is-correct", match);
      cell?.classList.toggle("is-wrong", !match);
      if (!match) ok = false;
    });
    return ok;
  }

  validateFormula(ref, expectedFormula) {
    const raw = this.getRaw(ref);
    const match = FormulaEngine.formulasMatch(raw, expectedFormula);
    this.cells[ref]?.classList.toggle("is-correct", match);
    this.cells[ref]?.classList.toggle("is-wrong", !match);
    return match;
  }

  _initFillHandle() {
    let dragging = false;
    let startRef = null;
    this.fillHandle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      dragging = true;
      startRef = this.selectedRef;
      this.fillHandle.hidden = false;
    });
    document.addEventListener("mouseup", () => {
      if (!dragging || !startRef) return;
      dragging = false;
      const startRow = parseInt(startRef.slice(1), 10);
      const col = startRef.charAt(0);
      const baseVal = this.toNumber(this.getRaw(startRef));
      for (let r = startRow + 1; r <= startRow + 3; r++) {
        const ref = `${col}${r}`;
        if (this.cells[ref]) {
          this.setRaw(ref, String(baseVal + (r - startRow)));
          this.commitCell(ref);
        }
      }
      ExcelMaster.toast("자동 채우기 완료!", "success");
    });
  }

  _positionFillHandle(ref) {
    const cell = this.cells[ref];
    if (!cell) return;
    const wrap = cell.parentElement;
    const rect = wrap.getBoundingClientRect();
    const parent = this.container.getBoundingClientRect();
    this.fillHandle.hidden = false;
    this.fillHandle.style.left = `${rect.right - parent.left - 6}px`;
    this.fillHandle.style.top = `${rect.bottom - parent.top - 6}px`;
  }

  toNumber(v) {
    return FormulaEngine.toNumber(v);
  }

  simulateShortcut(keys) {
    if (keys.includes("Ctrl+Shift+L")) this.toggleFilter();
    if (keys.includes("Alt+=") || keys.includes("Alt+=")) {
      this.autoSum("B6", "B1:B5");
    }
    if (keys.includes("Ctrl+S")) {
      ExcelMaster.toast("Ctrl+S 저장 완료!", "success");
    }
  }
}

window.VirtualExcelEngine = VirtualExcelEngine;
