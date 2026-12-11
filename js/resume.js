// Draws the resume roadmap with d3 and shows the details of whichever stop is selected.
// Content lives in resume-data.js.
(function () {
  "use strict";
  var data = window.RESUME || [];
  var TYPES = {
    work:     { label: "Work",         color: "var(--map-work)" },
    teaching: { label: "Teaching",     color: "var(--map-teaching)" },
    writing:  { label: "Writing",      color: "var(--map-writing)" },
    education: { label: "Education",   color: "var(--map-education)" },
    martial:  { label: "Martial arts", color: "var(--map-martial)" }
  };
  // Node outlines, centered on 0,0. Square, circle and triangle echo the logo.
  var SHAPES = {
    work:     "M-28,-28H28V28H-28Z",
    teaching: "M0,-31A31,31 0 1,1 0,31A31,31 0 1,1 0,-31Z",
    writing:  "M0,-40L39,28H-39Z",
    martial:  "M0,-39L39,0L0,39L-39,0Z",
    education: "M-17,-30H17L35,0L17,30H-17L-35,0Z"
  };

  var map = d3.select("#map");
  var detail = document.getElementById("detail");
  // Start on the most recent job, or the last stop if there are no jobs.
  var selected = data.map(function (d) { return d.type; }).lastIndexOf("work");
  if (selected < 0) selected = data.length - 1;
  var drawnVertical = null, drawnWidth = 0;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // ---- Details panel ----
  function body(d) {
    var link = null;
    if (d.link) {
      var external = /^https?:/.test(d.link.href);
      link = el("a", external ? { class: "btn btn--primary btn--sm", href: d.link.href, target: "_blank", rel: "noopener noreferrer", text: d.link.text + " ↗" }
                              : { class: "btn btn--primary btn--sm", href: d.link.href, text: d.link.text + " →" });
    }
    // Logo tile at the top right. Decorative: the organization's name is right beside it.
    var logo = null;
    if (d.icon) {
      logo = el("div", { class: "stop__logo" }, [el("img", { src: d.icon, alt: "" })]);
    } else if (d.plate) {
      logo = el("div", { class: "stop__logo stop__logo--text" + (d.stack ? " is-vertical" : ""), "aria-hidden": "true", text: d.initials });
    }
    return [
      el("div", { class: "stop__head" }, [
        el("div", {}, [
          el("p", { class: "stop__meta" }, [
            el("span", { class: "stop__type stop__type--" + d.type, text: TYPES[d.type].label }),
            el("span", { text: d.dates || d.when })
          ]),
          el("h2", { text: d.title }),
          el("p", { class: "stop__org", text: d.org })
        ]),
        logo
      ]),
      d.about ? el("p", { class: "stop__about", text: d.about }) : null,
      el("ul", { class: "stop__list" }, d.highlights.map(function (h) { return el("li", { text: h }); })),
      d.tags ? el("ul", { class: "tags" }, d.tags.map(function (t) { return el("li", { text: t }); })) : null,
      link
    ];
  }

  function showDetail() {
    var d = data[selected];
    var prev = el("button", { type: "button", class: "pager__btn", text: "← Earlier" });
    var next = el("button", { type: "button", class: "pager__btn", text: "Later →" });
    prev.disabled = selected === 0;
    next.disabled = selected === data.length - 1;
    prev.addEventListener("click", function () { select(selected - 1); });
    next.addEventListener("click", function () { select(selected + 1); });
    detail.className = "stop stop--" + d.type;
    detail.replaceChildren.apply(detail, body(d).filter(Boolean).concat(el("div", { class: "stop__nav" }, [prev, next])));
  }

  function select(i) {
    selected = Math.max(0, Math.min(data.length - 1, i));
    map.selectAll(".node")
      .classed("is-selected", function (_, j) { return j === selected; })
      .attr("aria-pressed", function (_, j) { return String(j === selected); });
    showDetail();
  }

  // ---- Roadmap ----
  // Wide screens: a road that winds left to right. Narrow screens: the same road, top to bottom.
  function draw(animate) {
    var width = map.node().clientWidth;
    var n = data.length;
    // Go vertical when there isn't room to give each stop's label enough space side by side.
    var vertical = width < Math.max(760, n * 88);
    drawnVertical = vertical;
    drawnWidth = width;
    var height = vertical ? n * 112 + 20 : 330;
    var points = data.map(function (_, i) {
      if (vertical) return [i % 2 ? 104 : 52, 66 + i * 112];
      var pad = 76;
      return [pad + i * ((width - pad * 2) / Math.max(1, n - 1)), i % 2 ? 215 : 115];
    });

    map.selectAll("svg").remove();
    var svg = map.append("svg").attr("width", width).attr("height", height).attr("viewBox", [0, 0, width, height]);

    var line = d3.line().curve(vertical ? d3.curveBumpY : d3.curveBumpX);
    var road = line(points);
    svg.append("path").attr("class", "road").attr("d", road);
    var center = svg.append("path").attr("class", "road__line").attr("d", road);

    var node = svg.selectAll(".node").data(data).join("g")
      .attr("class", function (d) { return "node node--" + d.type + (d.icon || d.plate ? " node--logo" : ""); })
      .attr("transform", function (_, i) { return "translate(" + points[i] + ")"; })
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) { return TYPES[d.type].label + ": " + d.title + ", " + d.org + ", " + d.when; })
      .on("click", function (event, d) {
        select(data.indexOf(d));
        // On phones the details sit below a tall map, so bring them into view.
        if (drawnVertical) detail.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      })
      .on("keydown", function (event, d) {
        var i = data.indexOf(d);
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(i); return; }
        var step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
                 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!step || !data[i + step]) return;
        event.preventDefault();
        select(i + step);
        svg.selectAll(".node").nodes()[i + step].focus();
      });

    // The inner group is what scales on hover, so it doesn't fight the position transform.
    var inner = node.append("g").attr("class", "node__inner");
    inner.append("path").attr("class", "node__shape").attr("d", function (d) { return SHAPES[d.type]; });
    inner.each(function (d) {
      var g = d3.select(this);
      var dy = d.type === "writing" ? 7 : 0; // a triangle's visual center is lower
      if (d.icon) {
        // Logos are fitted inside this box, keeping their proportions. Triangles have less room.
        var small = d.type === "writing" || d.type === "martial";
        var w = d.type === "writing" ? 34 : small ? 38 : 46, h = d.type === "writing" ? 38 : small ? 38 : 42;
        g.append("image").attr("href", d.icon).attr("x", -w / 2).attr("y", -h / 2 + dy).attr("width", w).attr("height", h);
      } else if (d.stack) {
        // One character per line, read top to bottom like vertical Japanese writing.
        var chars = Array.from(d.initials), lh = 16;
        var t = g.append("text").attr("class", "node__initials").style("font-size", "15px");
        chars.forEach(function (ch, i) {
          t.append("tspan").attr("x", 0).attr("y", (i - (chars.length - 1) / 2) * lh + dy).attr("dy", ".35em").text(ch);
        });
      } else {
        g.append("text").attr("class", "node__initials").attr("y", dy).attr("dy", ".35em")
          .style("font-size", (d.initials || "").length > 3 ? "13px" : (d.initials || "").length === 3 ? "15px" : "18px").text(d.initials);
      }
    });

    // Labels: beside the node when vertical; above the high stops and below the low ones when horizontal.
    var label = node.append("g").attr("class", "node__label")
      .attr("transform", function (_, i) {
        if (vertical) return "translate(" + (160 - points[i][0]) + ",-4)";
        return "translate(0," + (i % 2 ? 62 : -72) + ")";
      })
      .style("text-anchor", vertical ? "start" : "middle");
    label.append("text").attr("class", "node__name").text(function (d) { return d.label; });
    label.append("text").attr("class", "node__when").attr("y", 19).text(function (d) { return d.when; });

    if (animate && !reduceMotion) {
      var length = center.node().getTotalLength();
      svg.select(".road").attr("stroke-dasharray", length).attr("stroke-dashoffset", length)
        .transition().duration(1200).ease(d3.easeCubicOut).attr("stroke-dashoffset", 0);
      node.style("opacity", 0).transition().delay(function (_, i) { return 150 + i * 130; }).duration(300).style("opacity", 1);
    }
    select(selected);
  }

  // Full list under the map, for people who'd rather read straight through (and for printing).
  function buildList() {
    var list = document.getElementById("all");
    data.slice().reverse().forEach(function (d) {
      list.appendChild(el("article", { class: "stop stop--" + d.type }, body(d).filter(Boolean)));
    });
  }

  // Certifications, awards, etc.
  function buildExtras() {
    var box = document.getElementById("extras");
    (window.RESUME_EXTRAS || []).forEach(function (x) {
      box.appendChild(el("section", { class: "extra" }, [
        el("h2", { text: x.title }),
        el("ul", {}, x.items.map(function (t) { return el("li", { text: t }); }))
      ]));
    });
  }

  // Printing shows the full list, so open it first (closed <details> don't print).
  window.addEventListener("beforeprint", function () { document.querySelector(".fulllist").open = true; });

  // Theme toggle (same behavior as the home page)
  document.getElementById("theme").addEventListener("click", function () {
    var cur = document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* not saved: fine */ }
  });

  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { if (map.node().clientWidth !== drawnWidth) draw(false); }, 150);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  buildList();
  buildExtras();
  draw(true);
})();
