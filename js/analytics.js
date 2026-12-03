// Privacy-friendly analytics with GoatCounter (https://www.goatcounter.com): no cookies, no personal data,
// so no consent banner is needed.
//
// To turn it on: sign up at goatcounter.com, pick a code (e.g. "scttech" for scttech.goatcounter.com),
// and put that code below. Until then this file does nothing.
//
// Besides page views, it records clicks on links that leave the site (GitHub repos, live demos,
// YouTube, LinkedIn, Manning) as events named "out: <host/path>", so you can see which projects get clicked.
(function () {
  "use strict";
  var GOATCOUNTER_CODE = "scttech"; // https://scttech.goatcounter.com

  if (!GOATCOUNTER_CODE) return;
  // Don't count local previews (opening the file directly or a local dev server).
  if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.host === location.host || !/^https?:$/.test(a.protocol)) return;
    if (!window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({
      path: "out: " + a.host + a.pathname.replace(/\/$/, ""),
      title: (a.textContent || "").trim().slice(0, 80),
      event: true
    });
  });
})();
