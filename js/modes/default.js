/*
 * Overview mode — the default view everyone lands on.
 * Editorial hero, a bento grid of measured results, career track, project
 * case cards, skills, and a contact panel.
 */
(function () {
  "use strict";
  window.PortfolioModes = window.PortfolioModes || {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function li(items) { return items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join(""); }
  function emph(s) { return esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>"); }
  function repeat(n, html) { return new Array(n + 1).join(html); }

  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v9M4 8l4 4 4-4M3 14h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function head(n, title, sub) {
    return '<header class="d-head rv"><span class="d-head__n">' + n + "</span><h2>" + title + "</h2>" +
      (sub ? "<p>" + esc(sub) + "</p>" : "") + "</header>";
  }

  function resumeBtn(d, cls) {
    if (!d.resumeUrl) return "";
    return '<a class="d-btn ' + (cls || "") + '" href="' + esc(d.resumeUrl) + '" download="' + esc(d.resumeFile || "") + '">' + ARROW + "Download résumé</a>";
  }

  function bento(d) {
    var q = d.comparisons[0], c = d.comparisons[1], t = d.comparisons[2];
    var team = d.stats[2], ten = d.stats[3];
    var roles = d.experience.roles.slice().reverse();
    return (
      '<div class="d-bento">' +
        '<article class="d-tile d-tile--query rv">' +
          '<p class="d-tile__k">Query optimization</p>' +
          '<p class="d-tile__big">' + esc(d.stats[0].value) + ' <span>faster</span></p>' +
          '<p class="d-tile__t">' + esc(q.title) + ", after PostgreSQL schema, query and index work.</p>" +
          '<div class="d-bars">' +
            '<div><span>Before</span><i class="d-bars__track"><b style="--w:100%"></b></i><span>' + esc(q.before.text) + "</span></div>" +
            '<div class="is-after"><span>After</span><i class="d-bars__track"><b style="--w:1.2%"></b></i><span>' + esc(q.after.text) + "</span></div>" +
          "</div>" +
          '<p class="d-tile__foot">3,700 runs · local benchmark</p>' +
        "</article>" +

        '<article class="d-tile d-tile--cost rv">' +
          '<p class="d-tile__k">Agent cost</p>' +
          '<p class="d-tile__big"><s>' + esc(c.before.text) + "</s> " + esc(c.after.text) + "</p>" +
          '<p class="d-tile__t">per agent run — ' + esc(c.note.charAt(0).toLowerCase() + c.note.slice(1)) + ".</p>" +
          '<p class="d-tile__foot">Plus prompt caching: ' + esc(t.headline) + " input tokens</p>" +
        "</article>" +

        '<article class="d-tile rv">' +
          '<p class="d-tile__k">Team</p>' +
          '<p class="d-tile__num">' + esc(team.value) + "</p>" +
          '<p class="d-tile__t">' + esc(team.label) + "</p>" +
          '<div class="d-dots" aria-hidden="true">' + repeat(4, "<i></i>") + repeat(5, '<i class="is-b"></i>') + "</div>" +
          '<p class="d-tile__foot">4 platform · 5 implementation</p>' +
        "</article>" +

        '<article class="d-tile rv">' +
          '<p class="d-tile__k">Multi-tenancy</p>' +
          '<p class="d-tile__num">' + esc(ten.value) + "</p>" +
          '<p class="d-tile__t">' + esc(ten.label) + "</p>" +
          '<div class="d-stack" aria-hidden="true"><div>' + repeat(5, "<i></i>") + "</div><b></b></div>" +
          '<p class="d-tile__foot">' + esc(ten.detail) + "</p>" +
        "</article>" +

        '<article class="d-tile rv">' +
          '<p class="d-tile__k">Growth</p>' +
          '<p class="d-tile__num">2</p>' +
          '<p class="d-tile__t">promotions in four years</p>' +
          '<div class="d-steps" aria-hidden="true"><i></i><i></i><i></i></div>' +
          '<p class="d-tile__foot">' + roles.map(function (r) {
            return esc(r.title.replace("Software Development Engineer", "SDE"));
          }).join(" → ") + "</p>" +
        "</article>" +
      "</div>"
    );
  }

  function project(p, i) {
    var top = p.highlights.slice(0, 4), rest = p.highlights.slice(4);
    return (
      '<article class="d-case rv">' +
        '<div class="d-case__a">' +
          '<span class="d-case__n">0' + (i + 1) + "</span>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="d-case__sub">' + esc(p.subtitle) + "</p>" +
          '<p class="d-case__blurb">' + esc(p.blurb) + "</p>" +
          (p.metric ? '<p class="d-case__metric"><strong>' + esc(p.metric.value) + "</strong><span>" + esc(p.metric.label) + "</span></p>" : "") +
        "</div>" +
        '<div class="d-case__b">' +
          '<ul class="d-bullets">' + li(top) + "</ul>" +
          (rest.length
            ? '<details><summary><span class="more">+ ' + rest.length + ' more</span><span class="less">Show less</span></summary><ul class="d-bullets">' + li(rest) + "</ul></details>"
            : "") +
          '<ul class="d-tags">' + li(p.stack) + "</ul>" +
        "</div>" +
      "</article>"
    );
  }

  window.PortfolioModes.default = function (root, d) {
    var x = d.experience;
    var roles = x.roles.slice().reverse();
    var areas = x.leadershipAreas || [];

    root.innerHTML =
      '<div class="d-page">' +
        '<header class="d-top">' +
          '<a class="d-brand" href="#top"><span>' + esc(d.initials) + "</span>" + esc(d.name) + "</a>" +
          '<nav aria-label="Sections"><a href="#impact">Impact</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>' +
        "</header>" +

        '<main id="top">' +
          '<section class="d-hero">' +
            '<p class="d-chip"><span class="d-dot"></span>' + esc(d.shortRole) + " at " + esc(d.company) + " · " + esc(d.location) + "</p>" +
            "<h1>" + emph(d.headline || d.name) + "</h1>" +
            '<p class="d-lede">' + esc(d.summary[0]) + "</p>" +
            '<div class="d-actions">' +
              resumeBtn(d) +
              '<a class="d-btn d-btn--ghost" href="mailto:' + esc(d.email) + '">Email me</a>' +
              '<a class="d-btn d-btn--ghost" href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
              (d.github ? '<a class="d-btn d-btn--ghost" href="' + esc(d.github) + '" target="_blank" rel="noopener">GitHub ↗</a>' : "") +
            "</div>" +
            '<ul class="d-core" aria-label="Core stack">' + li(["Go", "PostgreSQL", "NATS JetStream", "Kubernetes", "Azure", "Claude API", "MCP"]) + "</ul>" +
          "</section>" +

          '<section id="impact">' +
            head("01", "Measured, not <em>guessed</em>", "The numbers behind the work.") +
            bento(d) +
          "</section>" +

          '<section id="about" class="d-about">' +
            head("02", "How I <em>work</em>") +
            '<div class="d-about__body rv">' +
              d.summary.slice(1).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
              '<aside class="d-hint">' +
                "<p><strong>Three ways to read this site.</strong> Prefer raw JSON and a terminal, or something louder?</p>" +
                '<div><button type="button" data-goto-mode="developer">Developer mode →</button>' +
                '<button type="button" data-goto-mode="creative">Creative mode →</button></div>' +
              "</aside>" +
            "</div>" +
          "</section>" +

          '<section id="experience">' +
            head("03", "Four years, one <em>climb</em>") +
            '<div class="d-company rv"><h3>' + esc(x.company) + "</h3><span>" + esc(x.location) + "</span><p>" + esc(x.about) + "</p></div>" +
            '<ol class="d-track rv">' +
              roles.map(function (r) {
                return '<li class="' + (r.current ? "is-current" : "") + '"><span class="d-track__p">' + esc(r.period) + "</span>" +
                  '<span class="d-track__t">' + esc(r.title) + "</span>" + (r.current ? "<em>Now</em>" : "") + "</li>";
              }).join("") +
            "</ol>" +
            '<ul class="d-own">' +
              x.leadership.map(function (l, i) {
                return '<li class="rv"><h4>' + esc(areas[i] || "Scope") + "</h4><p>" + esc(l) + "</p></li>";
              }).join("") +
            "</ul>" +
          "</section>" +

          '<section id="projects">' +
            head("04", "Things I <em>built</em>") +
            d.projects.map(project).join("") +
          "</section>" +

          '<section id="skills">' +
            head("05", "Tools of the <em>trade</em>") +
            '<div class="d-skills">' +
              d.skills.map(function (g) {
                return '<div class="rv"><h4>' + esc(g.group) + '</h4><ul class="d-tags">' + li(g.items) + "</ul></div>";
              }).join("") +
            "</div>" +
            '<p class="d-edu rv"><span>Education</span><strong>' + esc(d.education.school) + "</strong> — " + esc(d.education.degree) +
              " · " + esc(d.education.year) + " · " + esc(d.education.score) + "</p>" +
          "</section>" +

          '<section id="contact" class="d-contact rv">' +
            "<h2>Working on a platform, an agent runtime, or a query that takes <em>eight seconds?</em></h2>" +
            "<p>I'd like to hear about it.</p>" +
            '<div class="d-actions">' +
              '<a class="d-btn" href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a>" +
              resumeBtn(d, "d-btn--ghost") +
              '<a class="d-btn d-btn--ghost" href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
            "</div>" +
          "</section>" +
        "</main>" +

        '<footer class="d-foot"><span>© ' + new Date().getFullYear() + " " + esc(d.name) + "</span><span>Plain HTML, CSS and JavaScript — no framework, no build step.</span></footer>" +
      "</div>";

    // Reveal on scroll
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      },
      { threshold: 0.12 }
    );
    root.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

    return function () { io.disconnect(); };
  };
})();
