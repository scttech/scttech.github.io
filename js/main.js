(function () {
  "use strict";
  var GH = "https://github.com/scttech/";
  var PAGE_SIZE = 9;
  var grid = document.getElementById("grid");
  var pinned = document.getElementById("pinned");
  var filters = document.getElementById("filters");
  var pager = document.getElementById("pager");
  var dots = document.getElementById("dots");
  var status = document.getElementById("status");
  var active = "all";
  var page = 0;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // Project logos (decorative: the title right next to them says the same thing, so alt="")
  function logoImg(p, cls) {
    return el("img", { class: cls, src: p.logo, alt: "", loading: "lazy", decoding: "async" });
  }
  function titleRow(p, link) {
    var h = el("h3", {}, [link]);
    if (!p.logo) return h;
    return el("div", { class: "card__title" }, [logoImg(p, "card__icon"), h]);
  }

  // ---- Live GitHub data (description, stars, last updated) ----
  // One request to the public GitHub API for all repos, cached in the browser for an hour so
  // repeat visits don't use up the API's 60-requests-per-hour limit. If it fails, cards show no stats
  // and use the descriptions in projects.js.
  var stats = {};
  var STATS_KEY = "gh-repos-v2", STATS_TTL = 60 * 60 * 1000;
  var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat("en", { numeric: "auto" }) : null;

  function ago(iso) {
    var days = Math.round((Date.now() - new Date(iso)) / 864e5);
    if (!rtf || days > 60) return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });
    if (days < 14) return rtf.format(-days, "day");
    return rtf.format(-Math.round(days / 7), "week");
  }

  // The repo's "About" text on GitHub, or the one in projects.js if that is empty or not loaded.
  function description(p) {
    var s = stats[p.repo.toLowerCase()];
    return (s && s.desc) || p.desc;
  }

  function statsLine(p) {
    var s = stats[p.repo.toLowerCase()];
    if (!s) return null;
    var parts = [];
    if (s.stars > 0) parts.push(el("span", { class: "stat", title: s.stars + " GitHub stars" }, [
      el("span", { class: "star", "aria-hidden": "true", text: "★ " }), document.createTextNode(String(s.stars))
    ]));
    parts.push(el("span", { class: "stat", text: "Updated " + ago(s.pushed) }));
    return el("p", { class: "card__stats" }, parts);
  }

  function loadStats() {
    try {
      var c = JSON.parse(localStorage.getItem(STATS_KEY) || "null");
      if (c && Date.now() - c.t < STATS_TTL) { stats = c.d; return render(); }
    } catch (e) { /* storage unavailable (private mode etc.): just fetch */ }
    fetch("https://api.github.com/users/scttech/repos?per_page=100")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (repos) {
        var d = {};
        repos.forEach(function (r) { d[r.name.toLowerCase()] = { stars: r.stargazers_count, pushed: r.pushed_at, desc: (r.description || "").trim() }; });
        stats = d;
        try { localStorage.setItem(STATS_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { /* ignore */ }
        render();
      })
      .catch(function () { /* offline or rate-limited: cards show no stats and keep their own descriptions */ });
  }

  function card(p) {
    var color = (window.LANG_COLORS || {})[p.lang] || "#8899aa";
    var links = [el("a", { href: GH + p.repo, rel: "noopener", text: "Code" })];
    if (p.demo) links.unshift(el("a", { href: p.demo, rel: "noopener", class: "live", text: "Live demo ↗" }));

    var body = [
      p.featured ? el("span", { class: "badge", text: "Featured" }) : null,
      titleRow(p, el("a", { href: p.demo || GH + p.repo, rel: "noopener", text: p.title })),
      el("p", { class: "card__desc", text: description(p) }),
      el("ul", { class: "tags" }, p.topics.map(function (t) { return el("li", { text: t }); })),
      statsLine(p),
      p.buy ? el("a", { class: "buy", href: p.buy, target: "_blank", rel: "noopener noreferrer", text: "Get the book at Manning ↗" }) : null,
      el("div", { class: "card__foot" }, [
        el("span", { class: "lang" }, [el("i", { style: "background:" + color }), document.createTextNode(p.lang)]),
        el("span", { class: "links" }, links)
      ])
    ];
    var cls = "card" + (p.featured ? " card--featured" : "");
    if (!p.cover) return el("article", { class: cls, "data-cat": p.category }, body);
    // With a book cover: text on the left, cover on the right (stacked on phones).
    // The cover links to the purchase page, or to the repo if there's none.
    return el("article", { class: cls + " card--has-media", "data-cat": p.category }, [
      el("div", { class: "spot__text" }, body),
      el("a", { class: "card__cover", href: p.buy || GH + p.repo, target: "_blank", rel: "noopener noreferrer" }, [
        el("img", { src: p.cover, alt: "Cover of " + p.title, width: "360", height: "451", loading: "lazy", decoding: "async" })
      ])
    ]);
  }

  // Spotlight: one random project that has a live demo, picked once per page load
  // (so it doesn't change when the filters are used).
  var spotlight = (function () {
    var demos = window.PROJECTS.filter(function (p) { return p.demo; });
    return demos.length ? demos[Math.floor(Math.random() * demos.length)] : null;
  })();

  function spotlightCard(p) {
    var color = (window.LANG_COLORS || {})[p.lang] || "#8899aa";
    // The logo sits to the right of the text on wide screens.
    var media = p.logo ? el("div", { class: "spot__media" }, [logoImg(p, "")]) : null;
    var text = el("div", { class: "spot__text" }, [
      el("span", { class: "badge badge--spot", text: "Spotlight" }),
      el("h3", {}, [el("a", { href: p.demo, target: "_blank", rel: "noopener noreferrer", text: p.title })]),
      el("p", { class: "card__desc", text: description(p) }),
      el("ul", { class: "tags" }, p.topics.map(function (t) { return el("li", { text: t }); })),
      statsLine(p),
      el("div", { class: "card__foot" }, [
        el("span", { class: "lang" }, [el("i", { style: "background:" + color }), document.createTextNode(p.lang)]),
        el("span", { class: "links" }, [
          el("a", { href: GH + p.repo, rel: "noopener", text: "Code" }),
          el("a", { href: p.demo, target: "_blank", rel: "noopener noreferrer", class: "btn btn--primary btn--sm", text: "Try the live demo ↗" })
        ])
      ])
    ]);
    return el("article", { class: "card card--spotlight" + (media ? " card--has-media" : ""), "aria-label": "Spotlight project" }, [text, media]);
  }

  // Featured and Spotlight stay pinned at the top; the rest are shown PAGE_SIZE at a time.
  function render() {
    var list = window.PROJECTS.filter(function (p) { return active === "all" || p.category === active; });
    var top = list.filter(function (p) { return p.featured; }).map(card);
    if (spotlight && active === "all") top.push(spotlightCard(spotlight));
    pinned.replaceChildren.apply(pinned, top);
    pinned.hidden = !top.length;

    var rest = list.filter(function (p) { return !p.featured; });
    var pages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
    page = (page + pages) % pages; // wraps around, so Next on the last page goes back to the first
    var start = page * PAGE_SIZE;
    grid.replaceChildren.apply(grid, rest.slice(start, start + PAGE_SIZE).map(card));

    pager.hidden = pages < 2;
    status.textContent = rest.length ? (start + 1) + "–" + Math.min(start + PAGE_SIZE, rest.length) + " of " + rest.length : "";
    dots.replaceChildren.apply(dots, Array.from({ length: pages }, function (_, i) {
      return el("button", { type: "button", class: "pager__dot", "aria-label": "Page " + (i + 1), "aria-current": i === page ? "page" : "false", "data-page": String(i) });
    }));
  }

  function goTo(n) {
    page = n;
    render();
    // If the top of the grid has scrolled out of view, bring it back so the new cards are visible.
    var r = grid.getBoundingClientRect();
    if (r.top < 70) grid.scrollIntoView({ block: "start" });
  }
  document.getElementById("prev").addEventListener("click", function () { goTo(page - 1); });
  document.getElementById("next").addEventListener("click", function () { goTo(page + 1); });
  dots.addEventListener("click", function (e) {
    var d = e.target.closest(".pager__dot");
    if (d) goTo(Number(d.dataset.page));
  });

  function buildFilters() {
    window.CATEGORIES.forEach(function (c) {
      var count = c.id === "all" ? window.PROJECTS.length : window.PROJECTS.filter(function (p) { return p.category === c.id; }).length;
      if (!count) return;
      var b = el("button", { type: "button", class: "chip", "aria-pressed": String(c.id === active), "data-id": c.id, text: c.label + " " });
      b.appendChild(el("span", { text: String(count) }));
      filters.appendChild(b);
    });
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button.chip");
      if (!b) return;
      active = b.dataset.id;
      page = 0;
      Array.prototype.forEach.call(filters.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
  }

  // Theme toggle (defaults to the OS preference; choice is remembered)
  document.getElementById("theme").addEventListener("click", function () {
    var cur = document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  buildFilters();
  render();
  loadStats();
})();
