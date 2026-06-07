/**
 * Formula Engine - evaluates Excel-like formulas
 */
const FormulaEngine = {
  colToNum(col) {
    let n = 0;
    for (let i = 0; i < col.length; i++) n = n * 26 + (col.charCodeAt(i) - 64);
    return n;
  },

  parseRef(ref) {
    const m = ref.match(/^([A-Z]+)(\d+)$/i);
    if (!m) return null;
    return { col: m[1].toUpperCase(), row: parseInt(m[2], 10) };
  },

  parseRange(range, getValue) {
    const parts = range.split(":");
    if (parts.length !== 2) return [];
    const start = this.parseRef(parts[0]);
    const end = this.parseRef(parts[1]);
    if (!start || !end) return [];
    const values = [];
    const sc = this.colToNum(start.col);
    const ec = this.colToNum(end.col);
    for (let r = start.row; r <= end.row; r++) {
      for (let c = sc; c <= ec; c++) {
        let col = "";
        let n = c;
        while (n > 0) {
          const rem = (n - 1) % 26;
          col = String.fromCharCode(65 + rem) + col;
          n = Math.floor((n - 1) / 26);
        }
        values.push(getValue(`${col}${r}`));
      }
    }
    return values;
  },

  toNumber(v) {
    if (v === "" || v == null) return 0;
    const n = parseFloat(String(v).replace(/,/g, ""));
    return isNaN(n) ? 0 : n;
  },

  eval(formula, getValue, getRaw) {
    if (!formula || !String(formula).trim().startsWith("=")) {
      return { value: formula, error: null };
    }

    let f = String(formula).trim().slice(1);
    try {
      return { value: this._evalExpr(f, getValue, getRaw), error: null };
    } catch (e) {
      return { value: "#ERROR!", error: e.message };
    }
  },

  _evalExpr(f, getValue, getRaw) {
    f = f.trim();

    const funcMatch = f.match(/^(\w+)\((.*)\)$/i);
    if (funcMatch) {
      const name = funcMatch[1].toUpperCase();
      const args = this._splitArgs(funcMatch[2]);

      switch (name) {
        case "SUM":
          return this.parseRange(args[0], getValue).reduce((a, b) => a + this.toNumber(b), 0);
        case "AVERAGE": {
          const vals = this.parseRange(args[0], getValue).map((v) => this.toNumber(v));
          return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        }
        case "MAX":
          return Math.max(...this.parseRange(args[0], getValue).map((v) => this.toNumber(v)));
        case "MIN":
          return Math.min(...this.parseRange(args[0], getValue).map((v) => this.toNumber(v)));
        case "COUNT":
          return this.parseRange(args[0], getValue).filter((v) => v !== "" && !isNaN(this.toNumber(v))).length;
        case "IF": {
          const cond = this._evalCondition(args[0], getValue, getRaw);
          const t = args[1]?.replace(/^"|"$/g, "") ?? "";
          const fa = args[2]?.replace(/^"|"$/g, "") ?? "";
          return cond ? t : fa;
        }
        case "COUNTIF": {
          const range = this.parseRange(args[0], getValue);
          const crit = args[1]?.replace(/^"|"$/g, "") ?? "";
          return range.filter((v) => this._matchCriteria(v, crit)).length;
        }
        case "SUMIF": {
          const range = this.parseRange(args[0], getValue);
          const crit = args[1]?.replace(/^"|"$/g, "") ?? "";
          const sumRange = args[2]
            ? this.parseRange(args[2], getValue)
            : range.map((v) => this.toNumber(v));
          let total = 0;
          range.forEach((v, i) => {
            if (this._matchCriteria(v, crit)) total += this.toNumber(sumRange[i]);
          });
          return total;
        }
        case "SUMIFS": {
          const sumRange = this.parseRange(args[0], getValue);
          let total = 0;
          for (let i = 0; i < sumRange.length; i++) {
            let match = true;
            for (let j = 1; j < args.length; j += 2) {
              const critRange = this.parseRange(args[j], getValue);
              const crit = args[j + 1]?.replace(/^"|"$/g, "") ?? "";
              if (!this._matchCriteria(critRange[i], crit)) { match = false; break; }
            }
            if (match) total += this.toNumber(sumRange[i]);
          }
          return total;
        }
        case "COUNTIFS": {
          const countRange = this.parseRange(args[0], getValue);
          let count = 0;
          for (let i = 0; i < countRange.length; i++) {
            let match = true;
            for (let j = 0; j < args.length; j += 2) {
              const critRange = this.parseRange(args[j], getValue);
              const crit = args[j + 1]?.replace(/^"|"$/g, "") ?? "";
              if (!this._matchCriteria(critRange[i], crit)) { match = false; break; }
            }
            if (match) count++;
          }
          return count;
        }
        case "TEXT":
          return args[0]?.replace(/^"|"$/g, "") ?? "";
        case "CONCAT":
        case "CONCATENATE":
          return args.map((a) => a.replace(/^"|"$/g, "")).join("");
        case "TODAY":
          return new Date().toISOString().slice(0, 10);
        case "INDEX": {
          const arr = this.parseRange(args[1], getValue);
          const idx = this.toNumber(this._evalExpr(args[0], getValue, getRaw)) - 1;
          return arr[idx] ?? "";
        }
        case "MATCH": {
          const lookup = args[0]?.replace(/^"|"$/g, "") ?? "";
          const arr = this.parseRange(args[1], getValue);
          const idx = arr.findIndex((v) => String(v) === lookup);
          return idx >= 0 ? idx + 1 : "#N/A";
        }
        case "XLOOKUP": {
          const lookup = args[0]?.replace(/^"|"$/g, "") ?? "";
          const lookupArr = this.parseRange(args[1], getValue);
          const returnArr = this.parseRange(args[2], getValue);
          const idx = lookupArr.findIndex((v) => String(v) === lookup);
          return idx >= 0 ? returnArr[idx] : "#N/A";
        }
        case "UNIQUE":
          return [...new Set(this.parseRange(args[0], getValue))].join(", ");
        case "FILTER":
          return this.parseRange(args[0], getValue).filter((_, i) => {
            const condRange = this.parseRange(args[1], getValue);
            return condRange[i] === args[2]?.replace(/^"|"$/g, "");
          }).join(", ");
        default:
          throw new Error(`Unknown function: ${name}`);
      }
    }

    if (/^[A-Z]+\d+$/i.test(f)) return getValue(f.toUpperCase());
    if (/^[\d+\-*/().\s]+$/.test(f)) {
      return Function(`"use strict"; return (${f})`)();
    }
    return f;
  },

  _splitArgs(str) {
    const args = [];
    let current = "";
    let depth = 0;
    let inQuote = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '"') inQuote = !inQuote;
      if (ch === "(" && !inQuote) depth++;
      if (ch === ")" && !inQuote) depth--;
      if (ch === "," && depth === 0 && !inQuote) {
        args.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    if (current.trim()) args.push(current.trim());
    return args;
  },

  _evalCondition(expr, getValue, getRaw) {
    expr = expr.trim();
    const ops = [">=", "<=", "<>", "!=", ">", "<", "="];
    for (const op of ops) {
      const idx = expr.indexOf(op);
      if (idx > 0) {
        const left = this._evalExpr(expr.slice(0, idx).trim(), getValue, getRaw);
        const right = expr.slice(idx + op.length).trim().replace(/^"|"$/g, "");
        const l = this.toNumber(left) || left;
        const r = this.toNumber(right) || right;
        switch (op) {
          case ">=": return l >= r;
          case "<=": return l <= r;
          case ">": return l > r;
          case "<": return l < r;
          case "=": return String(l) === String(r);
          case "<>":
          case "!=": return String(l) !== String(r);
        }
      }
    }
    return !!expr;
  },

  _matchCriteria(value, criteria) {
    if (criteria.startsWith(">=")) return this.toNumber(value) >= this.toNumber(criteria.slice(2));
    if (criteria.startsWith("<=")) return this.toNumber(value) <= this.toNumber(criteria.slice(2));
    if (criteria.startsWith(">")) return this.toNumber(value) > this.toNumber(criteria.slice(1));
    if (criteria.startsWith("<")) return this.toNumber(value) < this.toNumber(criteria.slice(1));
    return String(value) === criteria;
  },

  normalizeFormula(f) {
    return String(f).trim().replace(/\s+/g, "").toUpperCase();
  },

  formulasMatch(a, b) {
    return this.normalizeFormula(a) === this.normalizeFormula(b);
  },
};

window.FormulaEngine = FormulaEngine;
