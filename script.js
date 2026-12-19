document.documentElement.classList.add("js");
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// mobile menu
const burger=$(".burger"),links=$(".navlinks");
burger&&burger.addEventListener("click",()=>links.classList.toggle("open"));

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));

// smooth page transition
$$("a[href$='.html']").forEach(a=>a.addEventListener("click",e=>{
  if(a.target||e.metaKey||e.ctrlKey)return;
  e.preventDefault();document.body.classList.add("leaving");
  setTimeout(()=>location.href=a.href,250);
}));
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});

// project filter
$$(".chip").forEach(c=>c.addEventListener("click",()=>{
  $$(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");
  const f=c.dataset.filter;
  $$("#projectGrid .card").forEach(card=>{
    const show=f==="all"||card.dataset.type===f;
    card.classList.toggle("hide",!show);
    if(show){card.classList.remove("pop");void card.offsetWidth;card.classList.add("pop")}
  });
}));

// copy to clipboard
const toast=$(".toast");
$$("[data-copy]").forEach(el=>el.addEventListener("click",()=>{
  navigator.clipboard&&navigator.clipboard.writeText(el.dataset.copy);
  toast.textContent="Copied to clipboard";toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}));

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