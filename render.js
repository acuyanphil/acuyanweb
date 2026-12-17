(function () {
  var KEY = "portfolio_content_v1";
  var D = JSON.parse(JSON.stringify(window.SITE));
  try { var s = localStorage.getItem(KEY); if (s) D = Object.assign(D, JSON.parse(s)); } catch (e) {}
  window.SITE_DATA = D;

  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ic = function (n) { return n ? '<i class="fi ' + (String(n).indexOf("brands-") === 0 ? "fi-" : "fi-rr-") + esc(n) + '"></i>' : ""; };
  var url = function (u) { u = String(u || "").trim(); return /^(javascript|data|vbscript):/i.test(u) ? "#" : esc(u); };
  var img = function (u) { u = String(u || "").trim(); return /^(data:image\/|[^:]*$|https?:)/i.test(u) ? esc(u) : ""; };
  var ul = function (a) { return a && a.length ? "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; };
  var pills = function (a) { return a && a.length ? '<div class="pills">' + a.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : ""; };
  var d = function (i) { return ' style="--d:' + (i % 6) + '"'; };
  var head = function (o, ico) { return '<span class="eyebrow rise"><i class="fi fi-rr-' + ico + '"></i>' + esc(o.eyebrow) + '</span><h1 class="rise" style="--d:1">' + esc(o.title) + '</h1><p class="lead rise" style="--d:2">' + esc(o.lead) + "</p>"; };
  var empty = function (t) { return '<p class="lead">' + esc(t) + "</p>"; };
  var thumb = function (i) { return i ? '<img class="thumb" src="' + img(i) + '" alt="" loading="lazy">' : ""; };
  var S = D.settings || {}, page = document.body.dataset.page, h = "";

  if (page === "index") {
    var o = D.home || {};
    h = '<div class="hero"><div><span class="eyebrow rise" style="--d:0"><i class="fi fi-rr-hand-wave"></i>' + esc(o.eyebrow) + '</span><h1 class="rise" style="--d:1">' + esc(o.title) + '</h1><p class="rise" style="--d:2">' + esc(o.text) + '</p><div class="actions rise" style="--d:3"><a class="btn" href="projects.html">' + esc(o.ctaPrimary || "View Projects") + ' <i class="fi fi-rr-arrow-right"></i></a><a class="btn ghost" href="' + url(S.cv) + '" download>' + esc(o.ctaSecondary || "Download CV") + ' <i class="fi fi-rr-download"></i></a></div></div><div class="avatar rise" style="--d:2">' + esc(S.logo) + (o.photo ? '<img src="' + img(o.photo) + '" alt="' + esc(S.name) + '" onerror="this.remove()">' : "") + '</div></div><div class="facts">' +
      (o.facts || []).map(function (f, i) { return '<div class="card reveal"' + d(i) + '><div class="ico">' + ic(f.icon) + "</div><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div>"; }).join("") + "</div>";
  }

  if (page === "about") {
    var a = D.about || {};
    h = head(a, "user");
    if ((a.education || []).length) h += '<section class="reveal"><h2><i class="fi fi-rr-graduation-cap"></i>' + esc(a.eduHeading || "Education") + '</h2><div class="timeline">' + a.education.map(function (e) { return '<div class="tl"><h3>' + esc(e.title) + "</h3><span>" + [e.place, e.period].filter(Boolean).map(esc).join(" &middot; ") + "</span>" + ul(e.points) + "</div>"; }).join("") + "</div></section>";
    if ((a.experience || []).length) h += '<section class="reveal"><h2><i class="fi fi-rr-briefcase"></i>' + esc(a.expHeading || "Experience") + '</h2><div class="grid" style="grid-template-columns:1fr">' + a.experience.map(function (e) { return '<div class="card">' + (e.period ? '<span class="badge">' + esc(e.period) + "</span>" : "") + "<h3>" + esc(e.role) + '</h3><span class="meta">' + esc(e.place) + "</span>" + ul(e.points) + "</div>"; }).join("") + "</div></section>";
    if ((a.skills || []).length) h += '<section class="reveal"><h2><i class="fi fi-rr-settings"></i>' + esc(a.skillsHeading || "Skills") + '</h2><div class="grid">' + a.skills.map(function (k) { return '<div class="card"><div class="ico">' + ic(k.icon) + "</div><h3>" + esc(k.title) + "</h3>" + pills(k.items) + "</div>"; }).join("") + "</div></section>";
    h += '<section class="two reveal"><div><h2><i class="fi fi-rr-users"></i>' + esc(a.affHeading || "Affiliations") + '</h2><div class="card">' + ul(a.affiliations) + '</div></div><div><h2><i class="fi fi-rr-language"></i>' + esc(a.langHeading || "Languages") + '</h2><div class="card">' + ul(a.languages) + "</div></div></section>";
  }

  if (page === "projects") {
    var p = D.projects || {};
    h = head(p, "apps") + '<div class="filters rise" style="--d:3"><button class="chip on" data-filter="all">' + esc(p.filterAll || "All") + '</button><button class="chip" data-filter="web">' + esc(p.filterWeb || "Web") + '</button><button class="chip" data-filter="other">' + esc(p.filterOther || "Other") + '</button></div>';
    h += (p.items || []).length ? '<div class="grid" id="projectGrid">' + p.items.map(function (x, i) {
      return '<article class="card reveal" data-type="' + esc(x.type) + '"' + d(i) + ">" + (x.badge ? '<span class="badge">' + esc(x.badge) + "</span>" : "") + (x.image ? thumb(x.image) : '<div class="ico">' + ic(x.icon || (x.type === "web" ? "globe" : "settings")) + "</div>") + "<h3>" + esc(x.title) + "</h3><p>" + esc(x.desc) + "</p>" +
        '<span class="tag ' + (x.type === "web" ? "web" : "") + '">' + (x.type === "web" ? esc(p.filterWeb || "Web") : esc(p.filterOther || "Other")) + "</span>" + (x.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
        (x.link ? '<br><a class="link" href="' + url(x.link) + '" target="_blank" rel="noopener">' + (x.type === "web" ? esc(p.viewWebLabel || "View project") : esc(p.viewOtherLabel || "View details")) + ' <i class="fi fi-rr-arrow-right"></i></a>' : "") + "</article>";
    }).join("") + "</div>" : empty(p.emptyText || "No projects yet.");
  }

  if (page === "cert") {
    var c = D.certs || {};
    h = head(c, "shield-check");
    h += (c.items || []).length ? '<div class="grid">' + c.items.map(function (x, i) {
      return '<article class="card reveal"' + d(i) + ">" + (x.badge ? '<span class="badge">' + esc(x.badge) + "</span>" : "") + (x.image ? thumb(x.image) : '<div class="ico">' + ic(x.icon || "shield-check") + "</div>") + "<h3>" + esc(x.title) + '</h3><span class="meta">' + [x.issuer, x.year].filter(Boolean).map(esc).join(" &middot; ") + "</span><p>" + esc(x.desc) + "</p>" +
        (x.link ? '<a class="link" href="' + url(x.link) + '" target="_blank" rel="noopener">' + esc(c.viewLabel || "View certificate") + ' <i class="fi fi-rr-arrow-right"></i></a>' : "") + "</article>";
    }).join("") + "</div>" : empty(c.emptyText || "No certifications yet.");
  }

  if (page === "contact") {
    var k = D.contact || {};
    h = head(k, "envelope") + '<div class="grid">' + (k.items || []).map(function (x, i) {
      var inner = '<div class="ico">' + ic(x.icon) + "</div><div><small>" + esc(x.label) + "</small>" + esc(x.value) + "</div>";
      return x.link ? '<a class="card contact-item reveal"' + d(i) + ' href="' + url(x.link) + '" target="_blank" rel="noopener">' + inner + '<i class="fi fi-rr-arrow-right copy"></i></a>'
        : '<div class="card contact-item reveal"' + d(i) + ' data-copy="' + esc(x.value) + '">' + inner + '<i class="fi fi-rr-copy copy"></i></div>';
    }).join("") + '</div><div class="actions reveal" style="margin-top:32px">' + (k.email ? '<a class="btn" href="mailto:' + esc(k.email) + '">' + esc(k.btnEmail || "Send an Email") + ' <i class="fi fi-rr-arrow-right"></i></a>' : "") + '<a class="btn ghost" href="' + url(S.cv) + '" download>' + esc(k.btnCv || "Download CV") + ' <i class="fi fi-rr-download"></i></a></div>';
  }

  var app = document.getElementById("app"); if (app) app.innerHTML = h;
  var m = document.querySelector(".logo-home .mark"); if (m) { m.textContent = S.logo; m.nextElementSibling.textContent = S.logoText; }
  var f = document.querySelector("footer"); if (f) f.textContent = S.footer;
  var t = { index: "Home", about: "About", projects: "Projects", cert: "Certifications", contact: "Contact" }[page]; if (t) document.title = t + " | " + S.name;

  // Apply editable nav labels
  var navMap = {
    "about.html": S.navAbout || "About",
    "projects.html": S.navProjects || "Projects",
    "cert.html": S.navCerts || "Certifications",
    "contact.html": S.navContact || "Contact"
  };
  document.querySelectorAll(".navlinks a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (navMap[href]) {
      var iconEl = a.querySelector("i");
      a.textContent = navMap[href];
      if (iconEl) a.prepend(iconEl);
    }
  });
})();
