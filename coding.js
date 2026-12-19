// Programming languages section for the About page.
// Reads about.coding from content.js (or the admin's saved browser copy) and draws animated skill bars.
(function () {
  if (document.body.dataset.page !== "about") return;
  var app = document.getElementById("app");
  if (!app) return;

  var base = (window.SITE && window.SITE.about) || {}, about = base;
  try {
    var s = localStorage.getItem("portfolio_content_v1");
    if (s) { var sa = (JSON.parse(s) || {}).about; if (sa) about = Object.assign({}, base, sa); }
  } catch (e) {}

  var list = Array.isArray(about.coding) ? about.coding : [];
  if (!list.length) return;

  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var level = function (n) { return n >= 85 ? "Advance" : n >= 70 ? "Pro" : n >= 50 ? "Mid" : n >= 35 ? "Moderate" : "Basic"; };
  var clamp = function (n) { return Math.max(0, Math.min(100, Math.round(+n || 0))); };

  var rows = list.map(function (x, i) {
    var n = clamp(x.percent);
    return '<div class="code-row"><div class="code-top"><b>' + esc(x.name) + '</b><span><span class="lvl">' + level(n) + '</span><span class="pct"><span data-count="' + n + '">' + n + '</span>%</span></span></div><div class="bar"><i style="--w:' + n + '%;--n:' + i + '"></i></div></div>';
  }).join("");

  var sec = document.createElement("section");
  sec.className = "reveal";
  sec.innerHTML = '<h2><i class="fi fi-rr-code-simple"></i>' + esc(about.codingHeading || "Programming Languages") + '</h2><div class="card"><div class="code-list">' + rows + '</div><p class="code-scale">Basic &middot; Moderate &middot; Mid &middot; Pro &middot; Advance</p></div>';

  var anchor = app.querySelector("section.two");
  anchor ? app.insertBefore(sec, anchor) : app.appendChild(sec);

  document.documentElement.classList.add("js");
  var box = sec.querySelector(".code-list");
  var counters = sec.querySelectorAll("[data-count]");
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var count = function (el) {
    var to = +el.dataset.count, t0 = null;
    (function step(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / 1100);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  };
  var play = function () { box.classList.add("go"); if (!still) counters.forEach(count); };

  if (!window.IntersectionObserver) { play(); return; }
  if (!still) counters.forEach(function (el) { el.textContent = "0"; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
  }, { threshold: 0.25 });
  io.observe(sec);
})();