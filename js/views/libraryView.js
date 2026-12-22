// Archival Bookshelf + Wide 2-Page Open Book Library Controller
// Scoped to #library-view; pulls live mastery from storage.js, persists bookmarks in
// codetype_state_v2 (Firestore-synced), and launches #practice-view drills directly.

import { BOOKS, getBookById } from "../curriculum/libraryBooks.js";
import { getTopicById } from "../curriculum/topics/index.js";
import { getSubtopicRating } from "../curriculum/rating.js";
import { getLibraryBookmarks, toggleLibraryBookmark } from "../storage.js";

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hlCpp(code) {
  const safe = esc(code);
  return safe
    .replace(
      /\b(for|while|if|else|return|const|auto|bool|true|false|nullptr|int|char|uint32_t|continue|void)\b/g,
      '<span class="s-kw">$1</span>'
    )
    .replace(
      /\b(vector|string|pair|set|unordered_map|unordered_set|priority_queue|queue|stack|greater|stringstream|ListNode|INT_MAX|INT_MIN)\b/g,
      '<span class="s-ty">$1</span>'
    )
    .replace(
      /\b(push_back|pop_back|size|empty|back|front|top|pop|push|sort|reverse|unique|erase|begin|end|count|find|lower_bound|upper_bound|substr|max|min|swap|gcd|isalnum|tolower|stoi|to_string|getline)\b/g,
      '<span class="s-fn">$1</span>'
    )
    .replace(/\b(\d+)\b/g, '<span class="s-nm">$1</span>');
}

function computeBookMastery(book) {
  const topic = getTopicById(book.topicId);
  if (!topic || !Array.isArray(topic.subtopics) || topic.subtopics.length === 0) {
    return 0;
  }
  let total = 0;
  for (const sub of topic.subtopics) {
    total += getSubtopicRating(sub.id);
  }
  return Math.max(0, Math.min(100, Math.round(total / topic.subtopics.length)));
}

function searchCatalog(q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return { bookIds: new Set(), hits: [] };

  const bookIds = new Set();
  const hits = [];

  for (const book of BOOKS) {
    book.chapters.forEach((ch, idx) => {
      const blob = [
        book.title,
        ch.title,
        ch.subtitle,
        ch.trigger,
        ch.diagram,
        ...(ch.gotchas || []),
        ...(ch.complexity || []).flat(),
        ...(ch.snippets || []).map((s) => `${s.name} ${s.code}`)
      ]
        .join(" ")
        .toLowerCase();

      if (blob.includes(needle)) {
        bookIds.add(book.id);
        hits.push({ book, spreadIdx: idx + 1, label: ch.title });
      }
    });

    const refBlob = [book.boss.title, book.boss.code, ...(book.cheatSheet || []).flat()]
      .join(" ")
      .toLowerCase();
    if (refBlob.includes(needle)) {
      bookIds.add(book.id);
      hits.push({ book, spreadIdx: 5, label: `Ref · ${book.boss.title}` });
    }
  }

  return { bookIds, hits };
}

export class LibraryView {
  constructor(rootEl, options = {}) {
    this.root = rootEl;
    this.onDrillSubtopic = options.onDrillSubtopic || options.onQuickPractice || (() => {});
    this.onDrillTopic = options.onDrillTopic || (() => {});
    this.onDrillBoss = options.onDrillBoss || (() => {});

    this.active = false;
    this.filter = "all"; // "all" | "band1" | "band2" | "bookmarked"
    this.query = "";
    this.activeBookId = null;
    this.spreadIdx = 0; // 0 = TOC, 1..4 = Chapters, 5 = Ref/Boss
    this.mobileSide = 0; // 0 = Left Page, 1 = Right Page (<= 860px)
    this.hideCode = false;
    this.isFlipping = false;
    this.toastTimer = null;
    this.touchStartX = 0;
    this.mounted = false;
    this.dragState = null;

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onResize = this._handleResize.bind(this);
    this._onPointerMove = this._handleDragMove.bind(this);
    this._onPointerUp = this._handleDragEnd.bind(this);
  }

  activate() {
    if (!this.active) {
      this.active = true;
      window.addEventListener("keydown", this._onKeyDown);
      window.addEventListener("resize", this._onResize);
    }
    this._ensureMounted();
  }

  deactivate() {
    this._cleanupDrag();
    if (this.active) {
      this.active = false;
      window.removeEventListener("keydown", this._onKeyDown);
      window.removeEventListener("resize", this._onResize);
    }
    clearTimeout(this.toastTimer);
  }

  resetToRoot() {
    this.activeBookId = null;
    this.spreadIdx = 0;
    this.mobileSide = 0;
    this.isFlipping = false;
  }

  render() {
    this._ensureMounted();
    this.activate();
    if (this.activeBookId) {
      this._showReaderView();
      this._renderBookInstant();
    } else {
      this._showShelfView();
      this._renderShelf();
    }
  }

  _isMobileSinglePage() {
    return typeof window !== "undefined" && window.innerWidth <= 860;
  }

  _getBookmarksSet() {
    return new Set(getLibraryBookmarks());
  }

  _ensureMounted() {
    if (this.mounted) return;
    this.mounted = true;

    this.root.innerHTML = `
      <div class="lib-shelf-view" id="lib-shelf-view">
        <header class="shelf-topbar">
          <div class="lib-brand" aria-hidden="true">
            <span class="brand-mark">ARCHIVE</span>
            <span class="brand-sep">/</span>
            <span class="brand-sub">C++17/20 Handbook</span>
          </div>

          <div class="catalog-search-wrap">
            <svg class="catalog-icon" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="9" cy="9" r="6"></circle>
              <line x1="13.5" y1="13.5" x2="18" y2="18"></line>
            </svg>
            <input
              type="text"
              class="catalog-input"
              id="lib-catalog-input"
              placeholder="Search containers, idioms, gotchas..."
              autocomplete="off"
              spellcheck="false"
              aria-label="Search Card Catalog"
            />
            <span class="catalog-kbd" aria-hidden="true">/</span>
            <div class="catalog-dropdown hidden" id="lib-catalog-dropdown" role="listbox"></div>
          </div>

          <div class="filter-group" role="group" aria-label="Shelf Filters">
            <button type="button" class="filter-pill active" data-filter="all">All</button>
            <button type="button" class="filter-pill" data-filter="band1">Band I</button>
            <button type="button" class="filter-pill" data-filter="band2">Band II</button>
            <button type="button" class="filter-pill" data-filter="bookmarked">Bookmarked</button>
          </div>
        </header>

        <div class="bookcase-stage">
          <div class="bookcase" aria-label="CodeType Archival Bookcase">
            <div class="cornice" aria-hidden="true"></div>
            <div class="carcass">
              <div class="carcass-inner">
                <div class="shelf-bay">
                  <div class="books-row" id="lib-shelf-row-1"></div>
                  <div class="shelf-plank">
                    <span class="brass-plate">Band I · Foundations</span>
                  </div>
                </div>
                <div class="shelf-bay">
                  <div class="books-row" id="lib-shelf-row-2"></div>
                  <div class="shelf-plank">
                    <span class="brass-plate">Band II · Patterns &amp; Structures</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="plinth" aria-hidden="true"></div>
          </div>
        </div>
      </div>

      <section class="lib-reader-view hidden" id="lib-reader-view" aria-live="polite">
        <header class="desk-toolbar">
          <div class="desk-left">
            <button type="button" class="desk-btn" id="lib-btn-close" title="Esc">← Return to Shelf</button>
            <button type="button" class="desk-btn" id="lib-btn-contents">Contents</button>
          </div>

          <div class="desk-center">
            <div class="spread-tabs" id="lib-spread-tabs" role="tablist">
              <button type="button" class="spread-tab" data-spread="0">TOC</button>
              <button type="button" class="spread-tab" data-spread="1">Ch 1</button>
              <button type="button" class="spread-tab" data-spread="2">Ch 2</button>
              <button type="button" class="spread-tab" data-spread="3">Ch 3</button>
              <button type="button" class="spread-tab" data-spread="4">Ch 4</button>
              <button type="button" class="spread-tab" data-spread="5">Ref</button>
            </div>
          </div>

          <div class="desk-right">
            <button type="button" class="desk-btn" id="lib-btn-hide-code">Hide Code</button>
            <button type="button" class="desk-btn" id="lib-btn-bookmark">Bookmark</button>
          </div>
        </header>

        <div class="desk-stage">
          <div class="book-cover-frame" id="lib-book-cover-frame">
            <div class="paper-block">
              <div class="book-spread" id="lib-book-spread">
                <article class="book-page left-page" id="lib-left-page"></article>
                <article class="book-page right-page" id="lib-right-page"></article>
                <div class="spine-gutter" aria-hidden="true"></div>
                <div class="page-ribbon" aria-hidden="true"></div>

                <div class="flip-sheet" id="lib-flip-sheet" aria-hidden="true">
                  <div class="flip-face flip-front" id="lib-flip-front"></div>
                  <div class="flip-face flip-back" id="lib-flip-back"></div>
                </div>

                <div class="edge-pull prev hidden" id="lib-edge-prev" aria-hidden="true"></div>
                <div class="edge-pull next hidden" id="lib-edge-next" aria-hidden="true"></div>
                <button type="button" class="corner-peel prev hidden" id="lib-peel-prev" aria-label="Previous page"></button>
                <button type="button" class="corner-peel next hidden" id="lib-peel-next" aria-label="Next page"></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="lib-toast" id="lib-toast" role="status"></div>
    `;

    this._bindStaticListeners();
  }

  _bindStaticListeners() {
    const searchEl = this.root.querySelector("#lib-catalog-input");
    searchEl?.addEventListener("input", (e) => {
      this.query = e.target.value;
      this._renderShelf();
    });

    this.root.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        this.filter = pill.dataset.filter;
        this.root.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
        this._renderShelf();
      });
    });

    this.root.querySelector("#lib-btn-close")?.addEventListener("click", () => this.closeBook());
    this.root.querySelector("#lib-btn-contents")?.addEventListener("click", () => this.jumpToSpread(0));
    this.root.querySelector("#lib-btn-hide-code")?.addEventListener("click", () => this.toggleHideCode());
    this.root.querySelector("#lib-btn-bookmark")?.addEventListener("click", () => this.toggleBookmark());

    this.root.querySelectorAll("#lib-spread-tabs .spread-tab").forEach((tab) => {
      tab.addEventListener("click", () => this.jumpToSpread(Number(tab.dataset.spread)));
    });

    // Delegate click events inside the open book spread (TOC rows, drill buttons, code reveal)
    const spreadEl = this.root.querySelector("#lib-book-spread");
    spreadEl?.addEventListener("click", (e) => {
      if (this.suppressNextSpreadClick) {
        this.suppressNextSpreadClick = false;
        return;
      }

      const codeWrap = e.target.closest(".code-wrap.blurred");
      if (codeWrap) {
        codeWrap.classList.remove("blurred");
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-spread]");
      if (jumpBtn) {
        this.jumpToSpread(Number(jumpBtn.dataset.jumpSpread));
        return;
      }

      const drillTopicBtn = e.target.closest("[data-drill-topic]");
      if (drillTopicBtn) {
        this.onDrillTopic(drillTopicBtn.dataset.drillTopic);
        return;
      }

      const drillSubBtn = e.target.closest("[data-drill-subtopic]");
      if (drillSubBtn) {
        this.onDrillSubtopic(drillSubBtn.dataset.drillSubtopic);
        return;
      }

      const drillBossBtn = e.target.closest("[data-drill-boss]");
      if (drillBossBtn) {
        this.onDrillBoss(drillBossBtn.dataset.drillBoss);
      }
    });

    // Mouse click-and-drag page peel from the left or right side of the book (desktop 2-page mode)
    spreadEl?.addEventListener("pointerdown", (e) => this._handleDragStart(e));
    // Fallback keyboard click activation on corner peel buttons (e.g. Enter/Space)
    this.root.querySelector("#lib-peel-prev")?.addEventListener("click", (e) => {
      if (e.detail === 0) this.turnPage(-1);
    });
    this.root.querySelector("#lib-peel-next")?.addEventListener("click", (e) => {
      if (e.detail === 0) this.turnPage(1);
    });

    // Touch swipe left/right to turn pages on phones & tablets
    spreadEl?.addEventListener(
      "touchstart",
      (e) => {
        this.touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    spreadEl?.addEventListener(
      "touchend",
      (e) => {
        if (!this.activeBookId) return;
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        if (Math.abs(dx) > 48) {
          this.turnPage(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  _showShelfView() {
    this.root.querySelector("#lib-reader-view")?.classList.add("hidden");
    this.root.querySelector("#lib-shelf-view")?.classList.remove("hidden");
  }

  _showReaderView() {
    this.root.querySelector("#lib-catalog-dropdown")?.classList.add("hidden");
    this.root.querySelector("#lib-shelf-view")?.classList.add("hidden");
    this.root.querySelector("#lib-reader-view")?.classList.remove("hidden");
  }

  _renderShelf() {
    const row1 = this.root.querySelector("#lib-shelf-row-1");
    const row2 = this.root.querySelector("#lib-shelf-row-2");
    const dd = this.root.querySelector("#lib-catalog-dropdown");
    if (!row1 || !row2 || !dd) return;

    row1.innerHTML = '<div class="bookend left" aria-hidden="true"></div>';
    row2.innerHTML = '<div class="bookend left" aria-hidden="true"></div>';

    const bookmarks = this._getBookmarksSet();
    const q = this.query.trim();
    const { bookIds, hits } = searchCatalog(q);

    this.root.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === this.filter);
    });

    const inputEl = this.root.querySelector("#lib-catalog-input");
    if (inputEl && inputEl.value !== this.query) {
      inputEl.value = this.query;
    }

    for (const book of BOOKS) {
      const mastery = computeBookMastery(book);
      const isBm = bookmarks.has(book.id);
      const passesFilter =
        this.filter === "all" ||
        (this.filter === "band1" && book.band === 1) ||
        (this.filter === "band2" && book.band === 2) ||
        (this.filter === "bookmarked" && isBm);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "book-spine";
      if (isBm) btn.classList.add("bookmarked");

      if (!passesFilter) {
        btn.classList.add("is-dimmed");
      } else if (q) {
        btn.classList.add(bookIds.has(book.id) ? "is-match" : "is-dimmed");
      }

      btn.style.setProperty("--spine", book.color);
      btn.style.setProperty("--h", book.h);
      btn.setAttribute("aria-label", `Volume ${book.roman}: ${book.title} (${mastery}% mastery)`);

      const chaps = book.chapters.map((c) => c.title).join(" · ");
      btn.title = `Vol. ${book.roman}: ${book.title} — ${chaps} (${mastery}% mastery)`;

      btn.innerHTML = `
        <span class="spine-ribbon" aria-hidden="true"></span>
        <span class="spine-vol">${esc(book.roman)}</span>
        <span class="spine-title">${esc(book.title)}</span>
        <span class="spine-mastery">${mastery}%</span>
      `;

      btn.addEventListener("click", () => this.openBook(book.id, 0));

      (book.band === 1 ? row1 : row2).appendChild(btn);
    }

    row1.insertAdjacentHTML("beforeend", '<div class="bookend right" aria-hidden="true"></div>');
    row2.insertAdjacentHTML("beforeend", '<div class="bookend right" aria-hidden="true"></div>');

    if (q) {
      dd.classList.remove("hidden");
      if (hits.length === 0) {
        dd.innerHTML = `
          <div class="dropdown-head"><span>Card Catalog</span><span>0 matches</span></div>
          <div style="padding:10px 12px;font-size:0.78rem;color:var(--ui-muted);">
            No entries matched "<strong>${esc(q)}</strong>".
          </div>
        `;
      } else {
        const items = hits
          .slice(0, 6)
          .map(
            (h) => `
              <button type="button" class="dropdown-item" data-open-book="${esc(h.book.id)}" data-open-spread="${h.spreadIdx}">
                <div class="dd-left">
                  <span class="dd-vol">VOL.${esc(h.book.roman)}</span>
                  <span class="dd-chap">${esc(h.label)}</span>
                  <span class="dd-book">in ${esc(h.book.title)}</span>
                </div>
                <span class="dd-jump">Open →</span>
              </button>
            `
          )
          .join("");
        dd.innerHTML = `
          <div class="dropdown-head"><span>Card Catalog Matches</span><span>${hits.length} found</span></div>
          ${items}
        `;
        dd.querySelectorAll("[data-open-book]").forEach((item) => {
          item.addEventListener("click", () => {
            this.openBook(item.dataset.openBook, Number(item.dataset.openSpread));
          });
        });
      }
    } else {
      dd.classList.add("hidden");
    }
  }

  _buildSpreadHtml(book, spreadIdx) {
    const blurCls = this.hideCode ? "blurred" : "";
    const mastery = computeBookMastery(book);

    // SPREAD 0: Frontispiece (Left) + Table of Contents (Right)
    if (spreadIdx === 0) {
      const left = `
        <div class="pg-header">
          <span>CODETYPE ARCHIVE</span>
          <span>BAND ${book.band === 1 ? "I · FOUNDATIONS" : "II · PATTERNS"}</span>
        </div>
        <div class="pg-body">
          <div class="frontispiece">
            <div class="fp-vol">VOLUME ${esc(book.roman)}</div>
            <h1 class="fp-title">${esc(book.title)}</h1>
            <div class="fp-rule"></div>
            <p class="fp-model">“${esc(book.mentalModel)}”</p>
            <div class="fp-mastery">
              <div class="fp-mastery-lbl"><span>Topic Mastery</span><span>${mastery}%</span></div>
              <div class="fp-bar"><div class="fp-bar-fill" style="width:${mastery}%"></div></div>
            </div>
            <div class="fp-actions">
              <button type="button" class="drill-btn" data-jump-spread="1">Start Reading →</button>
              <button type="button" class="drill-btn" data-drill-topic="${esc(book.topicId)}">Drill Topic →</button>
            </div>
          </div>
        </div>
        <div class="pg-footer"><span class="pg-num">i</span></div>
      `;

      const tocRows = book.chapters
        .map(
          (ch, idx) => `
            <button type="button" class="toc-row" data-jump-spread="${idx + 1}">
              <div class="toc-top">
                <span class="toc-num">0${idx + 1}.</span>
                <span class="toc-name">${esc(ch.title)}</span>
                <span class="toc-dots"></span>
                <span class="toc-pg">p. ${(idx + 1) * 2}</span>
              </div>
              <div class="toc-sub">${esc(ch.subtitle)}</div>
            </button>
          `
        )
        .join("");

      const right = `
        <div class="pg-header">
          <span>TABLE OF CONTENTS</span>
          <span>VOL. ${esc(book.roman)}</span>
        </div>
        <div class="pg-body">
          <h2 class="serif-h1">Contents</h2>
          <div class="toc-list">
            ${tocRows}
            <button type="button" class="toc-row" data-jump-spread="5">
              <div class="toc-top">
                <span class="toc-num">REF.</span>
                <span class="toc-name">Cheat Sheet &amp; Boss Pattern</span>
                <span class="toc-dots"></span>
                <span class="toc-pg">p. 10</span>
              </div>
              <div class="toc-sub">Rapid one-liners &amp; ${esc(book.boss.title)}</div>
            </button>
          </div>
        </div>
        <div class="pg-footer"><span class="pg-num">ii</span></div>
      `;
      return { left, right };
    }

    // SPREADS 1..4: Dedicated Subtopic Spread
    if (spreadIdx >= 1 && spreadIdx <= 4) {
      const ch = book.chapters[spreadIdx - 1];
      const pLeft = spreadIdx * 2;
      const pRight = pLeft + 1;

      const compRows = ch.complexity
        .map(
          ([op, bigO]) => `
            <tr><td class="comp-op">${esc(op)}</td><td class="comp-big">${esc(bigO)}</td></tr>
          `
        )
        .join("");

      const gotchas = ch.gotchas.map((g) => `<li>${esc(g)}</li>`).join("");

      const left = `
        <div class="pg-header">
          <span>VOL. ${esc(book.roman)} · ${esc(book.title)}</span>
          <span>CH. 0${spreadIdx}</span>
        </div>
        <div class="pg-body">
          <h1 class="serif-h1">${esc(ch.title)}</h1>
          <div class="trigger-box">
            <div class="micro-label">When to Reach for This</div>
            <div class="trigger-text">${esc(ch.trigger)}</div>
          </div>
          <div class="diagram-card">
            <div class="micro-label">${esc(ch.diagramTitle)}</div>
            <pre class="diagram-pre">${esc(ch.diagram)}</pre>
          </div>
          <div>
            <div class="micro-label">Gotchas &amp; Edge Cases</div>
            <ul class="gotcha-ul">${gotchas}</ul>
          </div>
        </div>
        <div class="pg-footer"><span class="pg-num">p. ${pLeft}</span></div>
      `;

      const snips = ch.snippets
        .map(
          (s) => `
            <div class="snippet-card">
              <div class="snippet-head">
                <span class="snip-tier">${esc(s.tier)}</span>
                <span class="snip-name">${esc(s.name)}</span>
              </div>
              <div class="code-wrap ${blurCls}">
                <pre class="code-pre">${hlCpp(s.code)}</pre>
              </div>
            </div>
          `
        )
        .join("");

      const right = `
        <div class="pg-header">
          <span>${esc(ch.title)} · SYNTAX &amp; IDIOMS</span>
          <span>C++17/20</span>
        </div>
        <div class="pg-body">
          ${snips}
          <div>
            <div class="micro-label">Complexity</div>
            <table class="comp-table">${compRows}</table>
          </div>
        </div>
        <div class="pg-footer">
          <button type="button" class="drill-btn" data-drill-subtopic="${esc(ch.subtopicId)}">Drill this subtopic →</button>
          <span style="font-style:italic;">p. ${pRight}</span>
        </div>
      `;
      return { left, right };
    }

    // SPREAD 5: Quick Reference (Left) & Boss Pattern (Right)
    const cheatHtml = book.cheatSheet
      .map(
        ([code, note]) => `
          <div class="cheat-row">
            <code class="cheat-code">${hlCpp(code)}</code>
            <span class="cheat-note">${esc(note)}</span>
          </div>
        `
      )
      .join("");

    const left = `
      <div class="pg-header">
        <span>APPENDIX · QUICK REFERENCE</span>
        <span>VOL. ${esc(book.roman)}</span>
      </div>
      <div class="pg-body">
        <h1 class="serif-h1">${esc(book.title)} Cheat Sheet</h1>
        <div class="snippet-card" style="padding:2px 4px;">
          ${cheatHtml}
        </div>
      </div>
      <div class="pg-footer"><span class="pg-num">p. 10</span></div>
    `;

    const bossNotes = book.boss.notes.map((n) => `<li>${esc(n)}</li>`).join("");
    const right = `
      <div class="pg-header">
        <span>BOSS PATTERN</span>
        <span>${esc(book.boss.complexity)}</span>
      </div>
      <div class="pg-body">
        <h2 class="serif-h2">${esc(book.boss.title)}</h2>
        <div class="snippet-card">
          <div class="snippet-head">
            <span class="snip-tier">Hard Boss</span>
            <span class="snip-name">LeetCode Core</span>
          </div>
          <div class="code-wrap ${blurCls}">
            <pre class="code-pre">${hlCpp(book.boss.code)}</pre>
          </div>
        </div>
        <div>
          <div class="micro-label">Key Walkthrough</div>
          <ul class="gotcha-ul">${bossNotes}</ul>
        </div>
      </div>
      <div class="pg-footer">
        <button type="button" class="drill-btn" data-drill-boss="${esc(book.topicId)}">Drill Boss Pattern →</button>
        <span style="font-style:italic;">p. 11</span>
      </div>
    `;
    return { left, right };
  }

  openBook(bookId, spreadIdx = 0) {
    const book = getBookById(bookId);
    if (!book) return;

    this.activeBookId = bookId;
    this.spreadIdx = spreadIdx;
    this.mobileSide = 0;

    this._showReaderView();
    this._renderBookInstant();
  }

  closeBook() {
    if (!this.activeBookId) return;
    this.activeBookId = null;
    this._showShelfView();
    this._renderShelf();
  }

  _renderBookInstant() {
    const book = getBookById(this.activeBookId);
    if (!book) return;

    const cover = this.root.querySelector("#lib-book-cover-frame");
    const spread = this.root.querySelector("#lib-book-spread");
    const leftEl = this.root.querySelector("#lib-left-page");
    const rightEl = this.root.querySelector("#lib-right-page");
    if (!cover || !spread || !leftEl || !rightEl) return;

    cover.style.setProperty("--active-cover", book.color);
    spread.classList.toggle("bookmarked", this._getBookmarksSet().has(book.id));

    const { left, right } = this._buildSpreadHtml(book, this.spreadIdx);
    leftEl.innerHTML = left;
    rightEl.innerHTML = right;

    if (this._isMobileSinglePage()) {
      leftEl.classList.toggle("mobile-hidden", this.mobileSide !== 0);
      rightEl.classList.toggle("mobile-hidden", this.mobileSide !== 1);
    } else {
      leftEl.classList.remove("mobile-hidden");
      rightEl.classList.remove("mobile-hidden");
    }

    this._updateReaderControls(book);
  }

  _updateReaderControls(book) {
    this.root.querySelectorAll("#lib-spread-tabs .spread-tab").forEach((tab) => {
      tab.classList.toggle("active", Number(tab.dataset.spread) === this.spreadIdx);
    });

    this.root.querySelector("#lib-btn-hide-code")?.classList.toggle("active", this.hideCode);
    this.root.querySelector("#lib-btn-bookmark")?.classList.toggle("active", this._getBookmarksSet().has(book.id));

    const canPrev = this._isMobileSinglePage()
      ? this.spreadIdx > 0 || this.mobileSide === 1
      : this.spreadIdx > 0;
    const canNext = this._isMobileSinglePage()
      ? this.spreadIdx < 5 || this.mobileSide === 0
      : this.spreadIdx < 5;

    this.root.querySelector("#lib-peel-prev")?.classList.toggle("hidden", !canPrev);
    this.root.querySelector("#lib-peel-next")?.classList.toggle("hidden", !canNext);
    this.root.querySelector("#lib-edge-prev")?.classList.toggle("hidden", !canPrev || this._isMobileSinglePage());
    this.root.querySelector("#lib-edge-next")?.classList.toggle("hidden", !canNext || this._isMobileSinglePage());
  }

  _handleDragStart(e) {
    if (!this.active || !this.activeBookId || this.isFlipping || this.dragState) return;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (this._isMobileSinglePage()) return;

    const spreadEl = this.root.querySelector("#lib-book-spread");
    if (!spreadEl) return;

    const isCornerPrev = Boolean(e.target.closest("#lib-peel-prev"));
    const isCornerNext = Boolean(e.target.closest("#lib-peel-next"));
    const isEdgePrev = Boolean(e.target.closest("#lib-edge-prev"));
    const isEdgeNext = Boolean(e.target.closest("#lib-edge-next"));

    if (!isCornerPrev && !isCornerNext && !isEdgePrev && !isEdgeNext) {
      // Allow pulling from the outer 18% left/right side of the book if not clicking interactive content
      if (e.target.closest("button, a, input, textarea, .code-wrap.blurred, .toc-row, .drill-btn")) return;
    }

    const rect = spreadEl.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);

    let dir = 0;
    if (isCornerNext || isEdgeNext || relX >= 0.82) dir = 1;
    else if (isCornerPrev || isEdgePrev || relX <= 0.18) dir = -1;
    else return;

    const targetSpread = this.spreadIdx + dir;
    if (targetSpread < 0 || targetSpread > 5) return;

    const book = getBookById(this.activeBookId);
    const leftEl = this.root.querySelector("#lib-left-page");
    const rightEl = this.root.querySelector("#lib-right-page");
    const sheet = this.root.querySelector("#lib-flip-sheet");
    const front = this.root.querySelector("#lib-flip-front");
    const back = this.root.querySelector("#lib-flip-back");
    if (!book || !leftEl || !rightEl || !sheet || !front || !back) return;

    e.preventDefault();
    const curHtml = this._buildSpreadHtml(book, this.spreadIdx);
    const nextHtml = this._buildSpreadHtml(book, targetSpread);

    if (dir === 1) {
      front.innerHTML = `<div class="book-page right-page" style="height:100%;">${curHtml.right}</div>`;
      back.innerHTML = `<div class="book-page left-page" style="height:100%;">${nextHtml.left}</div>`;
      rightEl.innerHTML = nextHtml.right;
    } else {
      front.innerHTML = `<div class="book-page left-page" style="height:100%;">${curHtml.left}</div>`;
      back.innerHTML = `<div class="book-page right-page" style="height:100%;">${nextHtml.right}</div>`;
      leftEl.innerHTML = nextHtml.left;
    }

    sheet.style.transition = "none";
    sheet.style.transform = "rotateY(0deg)";
    sheet.className = `flip-sheet active is-dragging ${dir === 1 ? "dir-next" : "dir-prev"}`;
    spreadEl.classList.add("is-page-dragging");

    this.dragState = {
      pointerId: e.pointerId,
      dir,
      targetSpread,
      startX: e.clientX,
      bookWidth: rect.width,
      progress: 0,
      moved: false,
      isCornerClick: isCornerPrev || isCornerNext
    };

    window.addEventListener("pointermove", this._onPointerMove);
    window.addEventListener("pointerup", this._onPointerUp);
    window.addEventListener("pointercancel", this._onPointerUp);
  }

  _handleDragMove(e) {
    const ds = this.dragState;
    if (!ds || e.pointerId !== ds.pointerId) return;
    const sheet = this.root.querySelector("#lib-flip-sheet");
    if (!sheet) return;

    const dx = e.clientX - ds.startX;
    if (Math.abs(dx) > 5) ds.moved = true;

    const travel = Math.max(200, ds.bookWidth * 0.68);
    const raw = ds.dir === 1 ? (ds.startX - e.clientX) / travel : (e.clientX - ds.startX) / travel;
    const progress = Math.max(0, Math.min(1, raw));
    ds.progress = progress;

    const angle = ds.dir === 1 ? -progress * 180 : progress * 180;
    const shadowAlpha = (Math.sin(progress * Math.PI) * 0.42).toFixed(3);
    sheet.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
    sheet.style.setProperty("--flip-shadow", shadowAlpha);
  }

  _handleDragEnd(e) {
    const ds = this.dragState;
    if (!ds || e.pointerId !== ds.pointerId) return;

    window.removeEventListener("pointermove", this._onPointerMove);
    window.removeEventListener("pointerup", this._onPointerUp);
    window.removeEventListener("pointercancel", this._onPointerUp);
    this.dragState = null;

    const spreadEl = this.root.querySelector("#lib-book-spread");
    const sheet = this.root.querySelector("#lib-flip-sheet");
    spreadEl?.classList.remove("is-page-dragging");

    if (!sheet) {
      this._renderBookInstant();
      return;
    }

    if (ds.moved) {
      this.suppressNextSpreadClick = true;
      setTimeout(() => {
        this.suppressNextSpreadClick = false;
      }, 60);
    }

    const shouldCommit = ds.progress >= 0.22 || (!ds.moved && ds.isCornerClick);
    const endAngle = shouldCommit ? (ds.dir === 1 ? -180 : 180) : 0;
    const durationMs = shouldCommit ? 260 : 210;

    this.isFlipping = true;
    sheet.style.transition = `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    void sheet.offsetWidth;
    sheet.style.transform = `rotateY(${endAngle}deg)`;
    sheet.style.setProperty("--flip-shadow", "0");

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      sheet.removeEventListener("transitionend", done);
      sheet.className = "flip-sheet";
      sheet.style.transition = "";
      sheet.style.transform = "";
      sheet.style.removeProperty("--flip-shadow");
      if (shouldCommit) {
        this.spreadIdx = ds.targetSpread;
      }
      this.isFlipping = false;
      this._renderBookInstant();
    };
    sheet.addEventListener("transitionend", done);
    setTimeout(done, durationMs + 60);
  }

  _cleanupDrag() {
    window.removeEventListener("pointermove", this._onPointerMove);
    window.removeEventListener("pointerup", this._onPointerUp);
    window.removeEventListener("pointercancel", this._onPointerUp);
    this.dragState = null;
    this.root.querySelector("#lib-book-spread")?.classList.remove("is-page-dragging");
  }

  turnPage(dir) {
    if (!this.activeBookId || this.isFlipping) return;

    if (this._isMobileSinglePage()) {
      if (dir === 1) {
        if (this.mobileSide === 0) {
          this.mobileSide = 1;
          this._renderBookInstant();
          return;
        }
        if (this.spreadIdx < 5) {
          this.spreadIdx++;
          this.mobileSide = 0;
          this._renderBookInstant();
          return;
        }
      } else {
        if (this.mobileSide === 1) {
          this.mobileSide = 0;
          this._renderBookInstant();
          return;
        }
        if (this.spreadIdx > 0) {
          this.spreadIdx--;
          this.mobileSide = 1;
          this._renderBookInstant();
          return;
        }
      }
      return;
    }

    const target = this.spreadIdx + dir;
    if (target < 0 || target > 5) return;
    this._animateSpreadFlip(target, dir);
  }

  jumpToSpread(target) {
    if (!this.activeBookId || this.isFlipping || target === this.spreadIdx) return;
    if (this._isMobileSinglePage()) {
      this.spreadIdx = target;
      this.mobileSide = 0;
      this._renderBookInstant();
      return;
    }
    this._animateSpreadFlip(target, target > this.spreadIdx ? 1 : -1);
  }

  _animateSpreadFlip(targetSpread, dir) {
    const book = getBookById(this.activeBookId);
    if (!book) return;

    this.isFlipping = true;
    const curHtml = this._buildSpreadHtml(book, this.spreadIdx);
    const nextHtml = this._buildSpreadHtml(book, targetSpread);

    const leftEl = this.root.querySelector("#lib-left-page");
    const rightEl = this.root.querySelector("#lib-right-page");
    const sheet = this.root.querySelector("#lib-flip-sheet");
    const front = this.root.querySelector("#lib-flip-front");
    const back = this.root.querySelector("#lib-flip-back");
    if (!leftEl || !rightEl || !sheet || !front || !back) {
      this.spreadIdx = targetSpread;
      this.isFlipping = false;
      this._renderBookInstant();
      return;
    }

    if (dir === 1) {
      front.innerHTML = `<div class="book-page right-page" style="height:100%;">${curHtml.right}</div>`;
      back.innerHTML = `<div class="book-page left-page" style="height:100%;">${nextHtml.left}</div>`;
      rightEl.innerHTML = nextHtml.right;
    } else {
      front.innerHTML = `<div class="book-page left-page" style="height:100%;">${curHtml.left}</div>`;
      back.innerHTML = `<div class="book-page right-page" style="height:100%;">${nextHtml.right}</div>`;
      leftEl.innerHTML = nextHtml.left;
    }

    sheet.className = `flip-sheet active ${dir === 1 ? "dir-next" : "dir-prev"}`;

    const finish = () => {
      sheet.removeEventListener("animationend", finish);
      sheet.className = "flip-sheet";
      this.spreadIdx = targetSpread;
      this.isFlipping = false;
      this._renderBookInstant();
    };
    sheet.addEventListener("animationend", finish);
  }

  toggleHideCode() {
    this.hideCode = !this.hideCode;
    this._renderBookInstant();
  }

  toggleBookmark() {
    if (!this.activeBookId) return;
    const { bookmarked } = toggleLibraryBookmark(this.activeBookId);
    this._showToast(bookmarked ? "Volume bookmarked on shelf" : "Bookmark ribbon removed");
    this._renderBookInstant();
  }

  _showToast(msg) {
    const el = this.root.querySelector("#lib-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  _handleKeyDown(e) {
    if (!this.active || this.root.classList.contains("hidden")) return;
    // Do not intercept keys while a modal dialog (e.g. Account / Rank) is open
    const activeModal = document.querySelector(".modal-backdrop:not(.hidden)");
    if (activeModal) return;

    const searchEl = this.root.querySelector("#lib-catalog-input");
    const isInputFocused =
      document.activeElement &&
      ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

    if (!this.activeBookId) {
      if (e.key === "/" && !isInputFocused) {
        e.preventDefault();
        searchEl?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchEl) {
        searchEl.blur();
        this.root.querySelector("#lib-catalog-dropdown")?.classList.add("hidden");
      }
      return;
    }

    if (isInputFocused) return;

    if (e.key === "Escape") {
      e.preventDefault();
      this.closeBook();
    } else if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      this.turnPage(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      this.turnPage(-1);
    }
  }

  _handleResize() {
    if (this.active && this.activeBookId) {
      this._renderBookInstant();
    }
  }
}
