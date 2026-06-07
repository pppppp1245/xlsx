/**
 * AI Learning Assistant - FAQ ê¸°ë°˜ ?„ìš°ë¯? */
ExcelMaster.initAI = () => {
  if (document.getElementById("ai-assistant")) return;

  const knowledge = [
    { keys: ["vlookup", "ë¸Œì´ë£©ì—…", "ë¸Œlookup"], answer: "VLOOKUP(ì°¾ì„ê°? ë²”ìœ„, ?´ë²ˆ?? FALSE) ???œì—??ê°’ì„ ì°¾ì•„ ?????°ì´?°ë? ê°€?¸ì˜µ?ˆë‹¤.\n\n?? =VLOOKUP(\"ê¹€ë¯¼ìˆ˜\",A2:C10,3,FALSE)\n\n?¤ìŠµ?€ [?¤ë¬´?? ??ì§ì› ëª…ë‹¨ ?„ë¡œ?íŠ¸?ì„œ ?´ë³´?¸ìš”!" },
    { keys: ["sumif", "?¸ì´??], answer: "SUMIF(ë²”ìœ„, ì¡°ê±´, [?©ê³„ë²”ìœ„]) ??ì¡°ê±´??ë§ëŠ” ê°’ë§Œ ?©ì‚°?©ë‹ˆ??\n\n?? =SUMIF(B:B,\"?ì—…\",C:C) ???ì—…?€ ë§¤ì¶œ ?©ê³„" },
    { keys: ["sumifs", "?¸ì´?„s"], answer: "SUMIFS(?©ê³„ë²”ìœ„, ì¡°ê±´1ë²”ìœ„, ì¡°ê±´1, ...) ???¬ëŸ¬ ì¡°ê±´?¼ë¡œ ?©ì‚°?©ë‹ˆ??\n\n?? =SUMIFS(D:D,A:A,\"1??",B:B,\"?œìš¸\")" },
    { keys: ["sum", "?©ê³„", "?”í•˜ê¸?], answer: "SUM(ë²”ìœ„) ???«ì ?©ê³„ë¥?êµ¬í•©?ˆë‹¤.\n\n?? =SUM(A1:A5)\n\n[ì¤‘ê¸‰] ?˜ì´ì§€?ì„œ ì§ì ‘ ?…ë ¥?˜ê³  ê²°ê³¼ë¥??•ì¸?˜ì„¸??" },
    { keys: ["if", "ì¡°ê±´", "?©ê²©"], answer: "IF(ì¡°ê±´, ì°¸ì¼ ?? ê±°ì§“????\n\n?? =IF(B2>=80,\"?©ê²©\",\"ë¶ˆí•©ê²?")\n\nì¡°ê±´??ì°¸ì´ë©?ì²?ê°? ê±°ì§“?´ë©´ ??ë²ˆì§¸ ê°’ì„ ë°˜í™˜?©ë‹ˆ??" },
    { keys: ["?¼ë²—", "pivot", "?¼ë²—?Œì´ë¸?], answer: "?¼ë²—?Œì´ë¸?ë§Œë“œ??ë²?\n1. ?°ì´??ë²”ìœ„ ? íƒ\n2. ?½ì… ???¼ë²—?Œì´ë¸?n3. ????ê°??„ë“œ ?œë˜ê·?n\n[ê³ ê¸‰] ?˜ì´ì§€?ì„œ ?¼í•‘ëª??°ì´?°ë¡œ ?¤ìŠµ?????ˆìŠµ?ˆë‹¤." },
    { keys: ["index", "match", "?¸ë±??], answer: "INDEX+MATCH ì¡°í•©:\n=INDEX(C:C, MATCH(\"ê¹€ë¯¼ìˆ˜\", A:A, 0))\n\nVLOOKUPë³´ë‹¤ ? ì—°?˜ê³  ???½ì…???ˆì „?©ë‹ˆ??" },
    { keys: ["?¨ì¶•??, "shortcut", "ctrl"], answer: "?„ìˆ˜ ?¨ì¶•??\n??Ctrl+C/V ??ë³µì‚¬/ë¶™ì—¬?£ê¸°\n??Ctrl+Shift+L ???„í„°\n??Alt+= ???ë™?©ê³„\n??F2 ???€ ?¸ì§‘\n\n[?¨ì¶•?? ?˜ì´ì§€?ì„œ ?¤ë³´??? ë‹ˆë©”ì´?˜ê³¼ ?¨ê»˜ ?°ìŠµ?˜ì„¸??" },
    { keys: ["?€??, "save"], answer: "Ctrl+Së¡??€?¥í•©?ˆë‹¤. ì²˜ìŒ ?€?????Œì¼ ?´ë¦„ê³??„ì¹˜ë¥?ì§€?•í•˜?¸ìš”.\n\n[ì´ˆê¸‰] ?˜ì´ì§€?ì„œ ?€???¤ìŠµ???????ˆìŠµ?ˆë‹¤." },
    { keys: ["?„í„°", "filter"], answer: "Ctrl+Shift+Lë¡??„í„°ë¥?? ê??©ë‹ˆ??\n\n?¤ë”???œë¡­?¤ìš´???ê¸°ê³? ì¡°ê±´ë³„ë¡œ ?°ì´?°ë? ê±¸ëŸ¬?????ˆìŠµ?ˆë‹¤." },
  ];

  const defaultAnswer = "ì§ˆë¬¸??ì¡°ê¸ˆ ??êµ¬ì²´?ìœ¼ë¡??´ì£¼?¸ìš”.\n\n?? \"SUMIF ?ˆì œ\", \"VLOOKUP??ë­ì—??\", \"?¼ë²—?Œì´ë¸?ë§Œë“œ??ë²?"";

  function findAnswer(q) {
    const lower = q.toLowerCase();
    for (const item of knowledge) {
      if (item.keys.some((k) => lower.includes(k))) return item.answer;
    }
    return defaultAnswer;
  }

  const widget = document.createElement("div");
  widget.id = "ai-assistant";
  widget.innerHTML = `
    <button type="button" class="ai-fab" aria-label="AI ?™ìŠµ ?„ìš°ë¯?>?’¬</button>
    <div class="ai-panel" hidden>
      <div class="ai-panel__header">
        <span>?¤– AI ?™ìŠµ ?„ìš°ë¯?/span>
        <button type="button" class="ai-close">??/button>
      </div>
      <div class="ai-messages">
        <div class="ai-msg ai-msg--bot">?ˆë…•?˜ì„¸?? ?‘ì? ?™ìŠµ???„ì??œë¦´ê²Œìš”.<br><br>VLOOKUP??ë­ì—??<br>SUMIF ?ˆì œ ë³´ì—¬ì¤?br>?¼ë²—?Œì´ë¸?ë§Œë“œ??ë²??Œë ¤ì¤?/div>
      </div>
      <div class="ai-input-wrap">
        <input type="text" class="ai-input" placeholder="ì§ˆë¬¸???…ë ¥?˜ì„¸??..">
        <button type="button" class="ai-send btn btn--primary btn--sm">?„ì†¡</button>
      </div>
    </div>
  `;
  document.body.appendChild(widget);

  const fab = widget.querySelector(".ai-fab");
  const panel = widget.querySelector(".ai-panel");
  const messages = widget.querySelector(".ai-messages");
  const input = widget.querySelector(".ai-input");

  fab.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) input.focus();
  });
  widget.querySelector(".ai-close").addEventListener("click", () => { panel.hidden = true; });

  function send() {
    const q = input.value.trim();
    if (!q) return;
    messages.innerHTML += `<div class="ai-msg ai-msg--user">${q}</div>`;
    input.value = "";
    setTimeout(() => {
      const answer = findAnswer(q).replace(/\n/g, "<br>");
      messages.innerHTML += `<div class="ai-msg ai-msg--bot">${answer}</div>`;
      messages.scrollTop = messages.scrollHeight;
    }, 400);
    messages.scrollTop = messages.scrollHeight;
  }

  widget.querySelector(".ai-send").addEventListener("click", send);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });
};

