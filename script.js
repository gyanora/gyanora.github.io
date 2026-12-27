/* Gyanora - site interactions and JSON data loader */
(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function renderTools(items) {
    const grid = byId("toolGrid");
    if (!grid) return;
    grid.innerHTML = items.map((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      const isLive = item.live !== false && hasUrl;
      const attrs = isLive
        ? `href="${safe(item.url)}" target="_blank" rel="noopener noreferrer"`
        : `href="#" aria-disabled="true" data-disabled="true"`;

      return `
      <a class="card ${isLive ? "is-live" : "is-soon"}" ${attrs} data-search="${safe(item.search || "")}">
        <div class="card-top">
          <div class="ico">${safe(item.icon)}</div>
          <span class="badge ${isLive ? "badge-live" : "badge-soon"}">${isLive ? "लाइव" : "जल्द"}</span>
        </div>
        <h3>${safe(item.title)}</h3>
        <p>${safe(item.description)}</p>
        <span class="go">${safe(item.status || (isLive ? "खोलें" : "जल्द उपलब्ध"))} →</span>
      </a>`;
    }).join("") + '<div class="empty" id="emptyState">कोई मिलान वाला टूल नहीं मिला।</div>';
  }

  function renderQuickLinks(targetId, items) {
    const target = byId(targetId);
    if (!target) return;
    target.innerHTML = items.map((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      return `
      <a href="${safe(item.url || "#")}" ${hasUrl ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" data-disabled="true"'}
         title="${safe(item.status || item.title)}">
        <span>${safe(item.icon)}</span>${safe(item.title)}
      </a>`;
    }).join("");
  }

  function blockDisabledLinks() {
    document.addEventListener("click", (event) => {
      const disabledLink = event.target.closest('a[data-disabled="true"]');
      if (disabledLink) event.preventDefault();
    });
  }

  function setupSearch() {
    const search = byId("toolSearch");
    const grid = byId("toolGrid");
    if (!search || !grid) return;
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase("hi");
      const cards = [...grid.querySelectorAll(".card")];
      let shown = 0;
      cards.forEach((card) => {
        const haystack = (card.innerText + " " + (card.dataset.search || "")).toLocaleLowerCase("hi");
        const match = haystack.includes(query);
        card.hidden = !match;
        if (match) shown++;
      });
      const empty = byId("emptyState");
      if (empty) empty.style.display = shown ? "none" : "block";
    });
  }

  function setupNavigation() {
    const menuButton = byId("menuBtn");
    const nav = byId("navLinks");
    if (menuButton && nav) {
      menuButton.addEventListener("click", () => {
        const opened = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(opened));
      });
      nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }));
    }
  }

  async function init() {
    setupNavigation();
    blockDisabledLinks();
    const year = byId("year");
    if (year) year.textContent = new Date().getFullYear();

    try {
      const response = await fetch("./data.json", { cache: "no-cache" });
      if (!response.ok) throw new Error("data.json लोड नहीं हो पाई");
      const data = await response.json();
      renderTools(Array.isArray(data.tools) ? data.tools : []);
      renderQuickLinks("teacherLinks", Array.isArray(data.teacherLinks) ? data.teacherLinks : []);
      renderQuickLinks("studentLinks", Array.isArray(data.studentLinks) ? data.studentLinks : []);
      setupSearch();
    } catch (error) {
      console.error("Gyanora data loading error:", error);
      const grid = byId("toolGrid");
      if (grid) grid.innerHTML = '<p class="load-error">संसाधन लोड नहीं हो सके। कृपया पेज रीफ्रेश करें।</p>';
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
