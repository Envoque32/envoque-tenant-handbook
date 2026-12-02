/* Tenant Handbook interactions. Stage 1 = faithful replica plus working navigation only.
   Toys and interactive moments come in the next stage (see README). */
(function () {
  "use strict";
  /* The printed Contents page: make each title and its page number a link to its spread. Visual is unchanged. */
  const MAP = [
    ["The Meaning of Ènvoque", "meaning"], ["Welcome to Ènvoque", "welcome"], ["Meet Your Leasing Journey", "journey"],
    ["The NSW Renting Process", "process"], ["Get Ready to Rent: The Fundamentals", "ready"], ["How to Apply", "ready"],
    ["Dealing with Agents, Landlords,", "dealing"], ["Private Owners and NCAT", "dealing"], ["Tools, Tips and Real Talk", "tools"],
    ["Tenant Power Moves", "tools"], ["Tenant Myth Busters", "myths"], ["Jargon & Lingo: Tenant Edition", "jargon"], ["Vacating Like a Legend", "vacate"]
  ];
  const PAGES = ["4", "6", "8", "10", "12", "13", "14", "16", "17", "18", "20", "22"];
  function wire() {
    /* desktop: one spread card; phone: the contents list sits on the second page card */
    const cards = [...document.querySelectorAll("#sp-contents, #sp-contents-2")];
    const lines = cards.flatMap(sp => sp.dataset.wired ? [] : (sp.dataset.wired = "1", [...sp.querySelectorAll(".ln")]));
    if (!lines.length) return;
    const goto = id => { location.hash = id; };
    lines.forEach(el => {
      const t = el.textContent.trim();
      const hit = MAP.find(m => m[0] === t) || null;
      const pg = PAGES.indexOf(t);
      let id = hit ? hit[1] : null;
      if (!id && pg > -1 && /^\d+$/.test(t)) id = [MAP[0], MAP[1], MAP[2], MAP[3], MAP[4], MAP[5], MAP[6], MAP[8], MAP[9], MAP[10], MAP[11], MAP[12]][pg][1];
      if (!id) return;
      el.style.cursor = "pointer"; el.setAttribute("role", "link"); el.setAttribute("tabindex", "0");
      el.addEventListener("click", () => goto(id));
      el.addEventListener("keydown", e => { if (e.key === "Enter") goto(id); });
    });
  }
  document.addEventListener("DOMContentLoaded", () => setTimeout(wire, 400));
  document.addEventListener("spread:change", wire);
  addEventListener("resize", () => setTimeout(wire, 400));
})();
