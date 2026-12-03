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

  function card(p) {
    var color = (window.LANG_COLORS || {})[p.lang] || "#8899aa";
    var links = [el("a", { href: GH + p.repo, rel: "noopener", text: "Code" })];
    if (p.demo) links.unshift(el("a", { href: p.demo, rel: "noopener", class: "live", text: "Live demo ↗" }));

    return el("article", { class: "card" + (p.featured ? " card--featured" : ""), "data-cat": p.category }, [
      p.featured ? el("span", { class: "badge", text: "Featured" }) : null,
      titleRow(p, el("a", { href: p.demo || GH + p.repo, rel: "noopener", text: p.title })),
      el("p", { class: "card__desc", text: p.desc }),
      el("ul", { class: "tags" }, p.topics.map(function (t) { return el("li", { text: t }); })),
      p.buy ? el("a", { class: "buy", href: p.buy, target: "_blank", rel: "noopener noreferrer", text: "Get the book at Manning ↗" }) : null,
      el("div", { class: "card__foot" }, [
        el("span", { class: "lang" }, [el("i", { style: "background:" + color }), document.createTextNode(p.lang)]),
        el("span", { class: "links" }, links)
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
      el("p", { class: "card__desc", text: p.desc }),
      el("ul", { class: "tags" }, p.topics.map(function (t) { return el("li", { text: t }); })),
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
})();
