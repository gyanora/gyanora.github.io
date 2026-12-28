/* Gyanora - site interactions and JSON data loader */
(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function formatHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url || "";
    }
  }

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

  function ensureUsefulLinksTabAndSection() {
    const nav = byId("navLinks");
    if (nav && !nav.querySelector('a[href="#useful-links"]')) {
      const link = document.createElement("a");
      link.href = "#useful-links";
      link.textContent = "Useful Links";
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        const menuBtn = byId("menuBtn");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      });
      nav.appendChild(link);
    }

    let section = byId("useful-links");
    if (!section) {
      const main = document.querySelector("main");
      if (!main) return null;
      section = document.createElement("section");
      section.className = "section ul-section";
      section.id = "useful-links";
      const notice = main.querySelector(".notice");
      if (notice) main.insertBefore(section, notice);
      else main.appendChild(section);
    }
    return section;
  }

  function renderUsefulLinks(categories) {
    if (!Array.isArray(categories) || !categories.length) return;
    const section = ensureUsefulLinksTabAndSection();
    if (!section) return;

    const totalCount = categories.reduce((acc, cat) => acc + (Array.isArray(cat.links) ? cat.links.length : 0), 0);
    let activeCat = "ALL";
    let searchQuery = "";

    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="kicker">Useful Links • राजस्थान शिक्षा विभाग</div>
          <h2>महत्वपूर्ण सरकारी पोर्टल एवं Useful Links</h2>
          <p class="sub">शिक्षकों, विद्यार्थियों, प्रधानाध्यापकों एवं अभिभावकों के दैनिक कार्यों के लिए ${totalCount} आधिकारिक सरकारी पोर्टल — 6 व्यवस्थित श्रेणियों में।</p>
        </div>
        <input type="search" id="usefulSearch" class="search" placeholder="पोर्टल खोजें... (शाला दर्पण, PayManager, RBSE, DIKSHA)" aria-label="Useful Links खोजें">
      </div>
      <div class="ul-tabs" id="usefulTabs" role="tablist" aria-label="Useful Links श्रेणियाँ"></div>
      <div id="usefulContent" aria-live="polite"></div>
      <div class="ul-note">
        <strong>ℹ️ नोट:</strong> कुछ विभागीय एवं कर्मचारी पोर्टल केवल अधिकृत लॉगिन से ही उपयोग किए जा सकते हैं। सरकारी पोर्टल के लॉगिन पेज समय के साथ बदल सकते हैं — किसी भी लिंक को <code>data.json</code> से आसानी से अपडेट किया जा सकता है।
      </div>
    `;

    const tabsEl = byId("usefulTabs");
    const contentEl = byId("usefulContent");
    const searchEl = byId("usefulSearch");

    function renderTabs() {
      const allBtn = `<button type="button" class="ul-tab ${activeCat === "ALL" ? "active" : ""}" data-cat="ALL">✨ सभी (${totalCount})</button>`;
      const catBtns = categories.map((cat) => {
        const count = Array.isArray(cat.links) ? cat.links.length : 0;
        const isActive = activeCat === cat.id;
        return `<button type="button" class="ul-tab ${isActive ? "active" : ""}" data-cat="${safe(cat.id)}">${safe(cat.icon)} ${safe(cat.title)} (${count})</button>`;
      }).join("");
      tabsEl.innerHTML = allBtn + catBtns;

      tabsEl.querySelectorAll(".ul-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderTabs();
          renderBody();
        });
      });
    }

    function renderBody() {
      const q = searchQuery.trim().toLocaleLowerCase("hi");
      const visibleCats = categories.filter((cat) => activeCat === "ALL" || cat.id === activeCat);
      let matchedTotal = 0;

      const blocks = visibleCats.map((cat) => {
        const links = (Array.isArray(cat.links) ? cat.links : []).filter((item) => {
          if (!q) return true;
          const text = `${cat.title} ${cat.subtitle || ""} ${item.title} ${item.description} ${item.keywords || ""} ${item.url}`.toLocaleLowerCase("hi");
          return text.includes(q);
        });
        if (!links.length) return "";
        matchedTotal += links.length;

        const cardsHtml = links.map((item) => `
          <div class="ul-card">
            <div class="ul-card-top">
              <div class="ul-ico" aria-hidden="true">${safe(item.icon || "🔗")}</div>
              <span class="ul-cat-pill">${safe(cat.title)}</span>
            </div>
            <h3>${safe(item.title)}</h3>
            <p>${safe(item.description)}</p>
            <div class="ul-card-foot">
              <span class="ul-host" title="${safe(item.url)}">${safe(formatHost(item.url))}</span>
              <a class="ul-open-btn" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">Open Website ↗</a>
            </div>
          </div>
        `).join("");

        return `
          <div class="ul-cat-block">
            <div class="ul-cat-head">
              <div>
                <h3><span>${safe(cat.icon)}</span> ${safe(cat.title)}</h3>
                ${cat.subtitle ? `<p>${safe(cat.subtitle)}</p>` : ""}
              </div>
              <span class="ul-count">${links.length} लिंक</span>
            </div>
            <div class="ul-grid">${cardsHtml}</div>
          </div>
        `;
      }).join("");

      contentEl.innerHTML = matchedTotal
        ? blocks
        : '<div class="empty" style="display:block;">खोज से मेल खाता कोई सरकारी पोर्टल नहीं मिला।</div>';
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        searchQuery = searchEl.value;
        renderBody();
      });
    }

    renderTabs();
    renderBody();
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
      renderUsefulLinks(Array.isArray(data.usefulLinks) ? data.usefulLinks : []);
      setupSearch();
    } catch (error) {
      console.error("Gyanora data loading error:", error);
      const grid = byId("toolGrid");
      if (grid) grid.innerHTML = '<p class="load-error">संसाधन लोड नहीं हो सके। कृपया पेज रीफ्रेश करें।</p>';
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
