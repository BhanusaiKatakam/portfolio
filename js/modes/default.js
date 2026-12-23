/*
 * Overview mode — the default view everyone lands on.
 * Sticky identity column on the left, scrolling story on the right.
 */
(function () {
  "use strict";
  window.PortfolioModes = window.PortfolioModes || {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var SECTIONS = [
    ["about", "About"],
    ["impact", "Impact"],
    ["experience", "Experience"],
    ["projects", "Projects"],
    ["skills", "Skills"],
    ["contact", "Contact"],
  ];

  function links(d) {
    var out = [
      '<a href="mailto:' + esc(d.email) + '">Email</a>',
      '<a href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>',
    ];
    if (d.github) out.push('<a href="' + esc(d.github) + '" target="_blank" rel="noopener">GitHub</a>');
    if (d.resumeUrl) out.push('<a href="' + esc(d.resumeUrl) + '" download>Résumé</a>');
    return out.join("");
  }

  function project(p) {
    var top = p.highlights.slice(0, 3);
    var rest = p.highlights.slice(3);
    return (
      '<article class="d-project">' +
        '<header><h3>' + esc(p.name) + '</h3><p class="d-project__sub">' + esc(p.subtitle) + "</p></header>" +
        '<p class="d-project__blurb">' + esc(p.blurb) + "</p>" +
        '<ul class="d-bullets">' + top.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
        (rest.length
          ? '<details><summary><span class="more">Show ' + rest.length + ' more</span><span class="less">Show less</span></summary>' +
            '<ul class="d-bullets">' + rest.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul></details>"
          : "") +
        '<ul class="d-tags">' + p.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      "</article>"
    );
  }

  window.PortfolioModes.default = function (root, d) {
    var x = d.experience;
    root.innerHTML =
      '<div class="d-wrap">' +
        '<header class="d-side">' +
          "<div>" +
            '<p class="d-eyebrow"><span class="d-dot"></span>' + esc(d.shortRole) + " · " + esc(d.company) + "</p>" +
            "<h1>" + esc(d.name) + "</h1>" +
            '<p class="d-role">' + esc(d.role) + "</p>" +
            '<p class="d-tagline">' + esc(d.tagline) + "</p>" +
            '<nav class="d-nav" aria-label="Sections"><ul>' +
              SECTIONS.map(function (s) {
                return '<li><a href="#' + s[0] + '"><span class="d-nav__line"></span>' + s[1] + "</a></li>";
              }).join("") +
            "</ul></nav>" +
          "</div>" +
          '<div class="d-side__foot">' +
            '<div class="d-links">' + links(d) + "</div>" +
            '<p class="d-loc">' + esc(d.location) + "</p>" +
          "</div>" +
        "</header>" +

        '<main class="d-main">' +
          '<section id="about" aria-label="About">' +
            '<h2 class="d-h">About</h2>' +
            d.summary.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
            '<aside class="d-hint">' +
              "<p><strong>Three ways to read this site.</strong> This is the overview. Prefer raw JSON and a terminal, or something louder?</p>" +
              '<div><button type="button" data-goto-mode="developer">Developer mode →</button>' +
              '<button type="button" data-goto-mode="creative">Creative mode →</button></div>' +
            "</aside>" +
          "</section>" +

          '<section id="impact" aria-label="Impact">' +
            '<h2 class="d-h">Impact</h2>' +
            '<ul class="d-stats">' +
              d.stats.map(function (s) {
                return '<li><span class="d-stat__v">' + esc(s.value) + '</span><span class="d-stat__l">' + esc(s.label) +
                  '</span><span class="d-stat__d">' + esc(s.detail) + "</span></li>";
              }).join("") +
            "</ul>" +
          "</section>" +

          '<section id="experience" aria-label="Experience">' +
            '<h2 class="d-h">Experience</h2>' +
            '<div class="d-company"><h3>' + esc(x.company) + '</h3><span>' + esc(x.location) + "</span></div>" +
            '<p class="d-muted">' + esc(x.about) + "</p>" +
            '<ol class="d-roles">' +
              x.roles.map(function (r) {
                return '<li class="' + (r.current ? "is-current" : "") + '"><span class="d-roles__t">' + esc(r.title) +
                  (r.current ? ' <em>Current</em>' : "") + '</span><span class="d-roles__p">' + esc(r.period) + "</span></li>";
              }).join("") +
            "</ol>" +
            '<h4 class="d-sub">Leadership &amp; delivery</h4>' +
            '<ul class="d-bullets">' + x.leadership.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
          "</section>" +

          '<section id="projects" aria-label="Projects">' +
            '<h2 class="d-h">Projects</h2>' +
            d.projects.map(project).join("") +
          "</section>" +

          '<section id="skills" aria-label="Skills">' +
            '<h2 class="d-h">Skills</h2>' +
            '<dl class="d-skills">' +
              d.skills.map(function (g) {
                return "<div><dt>" + esc(g.group) + "</dt><dd>" +
                  g.items.map(function (i) { return "<span>" + esc(i) + "</span>"; }).join("") + "</dd></div>";
              }).join("") +
            "</dl>" +
            '<h4 class="d-sub">Education</h4>' +
            '<p class="d-edu"><strong>' + esc(d.education.school) + "</strong> — " + esc(d.education.degree) +
              ' <span class="d-muted">· ' + esc(d.education.year) + " · " + esc(d.education.score) + "</span></p>" +
          "</section>" +

          '<section id="contact" aria-label="Contact" class="d-contact">' +
            '<h2 class="d-h">Contact</h2>' +
            '<p class="d-contact__big">Working on a platform, an agent runtime, or a query that takes eight seconds? I\'d like to hear about it.</p>' +
            '<a class="d-btn" href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a>" +
            '<a class="d-btn d-btn--ghost" href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
          "</section>" +

          '<footer class="d-foot">Built by hand with plain HTML, CSS and JavaScript — no framework, no build step.</footer>' +
        "</main>" +
      "</div>";

    // Scroll spy for the side nav
    var navLinks = root.querySelectorAll(".d-nav a");
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          navLinks.forEach(function (a) { a.classList.remove("is-active"); });
          if (byId[e.target.id]) byId[e.target.id].classList.add("is-active");
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    root.querySelectorAll(".d-main section[id]").forEach(function (s) { io.observe(s); });
    if (navLinks[0]) navLinks[0].classList.add("is-active");

    return function () { io.disconnect(); };
  };
})();
