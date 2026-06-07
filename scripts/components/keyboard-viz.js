/**
 * Keyboard Visualizer Component
 */
ExcelMaster.createKeyboardViz = (container) => {
  const el = typeof container === "string" ? document.querySelector(container) : container;
  if (!el) return null;

  const layout = [
    ["Esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"],
    ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
    ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
    ["Caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
    ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
    ["Ctrl", "Alt", "Space", "Alt", "Ctrl"],
  ];

  const keyMap = {
    "Ctrl+C": ["Ctrl", "C"],
    "Ctrl+V": ["Ctrl", "V"],
    "Ctrl+Z": ["Ctrl", "Z"],
    "Ctrl+F": ["Ctrl", "F"],
    "Ctrl+H": ["Ctrl", "H"],
    "Ctrl+T": ["Ctrl", "T"],
    "Ctrl+B": ["Ctrl", "B"],
    "Ctrl+Shift+L": ["Ctrl", "Shift", "L"],
    F2: ["F2"],
    F4: ["F4"],
    "Alt+=": ["Alt", "="],
  };

  el.classList.add("keyboard-viz");

  layout.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "keyboard-viz__row";
    row.forEach((key) => {
      const keyEl = document.createElement("button");
      keyEl.className = "key";
      keyEl.dataset.key = key;
      keyEl.textContent = key;
      if (["Backspace", "Tab", "Caps", "Enter", "Shift"].includes(key)) {
        keyEl.classList.add("key--wide");
      }
      if (key === "Space") {
        keyEl.classList.add("key--extra-wide");
        keyEl.textContent = "";
      }
      rowEl.appendChild(keyEl);
    });
    el.appendChild(rowEl);
  });

  const allKeys = el.querySelectorAll(".key");

  function highlightShortcut(shortcut) {
    allKeys.forEach((k) => k.classList.remove("is-active"));
    const keys = keyMap[shortcut];
    if (!keys) return;
    keys.forEach((keyName) => {
      allKeys.forEach((k) => {
        if (k.dataset.key === keyName) {
          k.classList.add("is-active");
          setTimeout(() => k.classList.remove("is-active"), 800);
        }
      });
    });
  }

  allKeys.forEach((keyEl) => {
    keyEl.addEventListener("click", () => {
      keyEl.classList.add("is-active");
      setTimeout(() => keyEl.classList.remove("is-active"), 300);
    });
  });

  return { highlightShortcut, el };
};

ExcelMaster.initShortcutCards = (keyboardViz) => {
  document.querySelectorAll(".shortcut-card").forEach((card) => {
    const shortcut = card.dataset.shortcut;
    card.addEventListener("click", () => {
      keyboardViz?.highlightShortcut(shortcut);
    });
    card.querySelector(".try-shortcut-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      keyboardViz?.highlightShortcut(shortcut);
      ExcelMaster.toast(`${shortcut} 단축키를 연습해보세요!`);
    });
  });
};
