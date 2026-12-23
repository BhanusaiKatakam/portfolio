/*
 * Creative mode — the same story, told loudly.
 * Big type, before/after bars, a horizontal project reel, scroll reveals.
 */
(function () {
  "use strict";
  window.PortfolioModes = window.PortfolioModes || {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var WORDS = ["backends.", "agent runtimes.", "event streams.", "teams.", "fast queries."];

  window.PortfolioModes.creative = function (root, d, api) {
    var first = d.name.split(" ")[0], last = d.name.split(" ").slice(1).join(" ");
    var allSkills = [];
    d.skills.forEach(function (g) { allSkills = allSkills.concat(g.items); });
    var marquee = allSkills.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    var roles = d.experience.roles.slice().reverse();

    root.innerHTML =
      '<div class="c-wrap">' +
        '<div class="c-glow" aria-hidden="true"></div>' +
        '<header class="c-top"><span class="c-logo">' + esc(d.initials) + "</span></header>" +

        '<section class="c-hero">' +
          '<p class="c-kicker">' + esc(d.shortRole) + " · " + esc(d.company) + " · " + esc(d.location) + "</p>" +
          '<h1><span class="c-line">' + esc(first) + '</span><span class="c-line c-line--alt">' + esc(last) + "</span></h1>" +
          '<p class="c-build">I build <span class="c-word" id="c-word">' + WORDS[0] + "</span></p>" +
          '<p class="c-lede">' + esc(d.tagline) + "</p>" +
          '<div class="c-hero__actions">' +
            (d.resumeUrl ? '<a class="c-pill" href="' + esc(d.resumeUrl) + '" download="' + esc(d.resumeFile || "") + '">Download résumé ↓</a>' : "") +
            '<a class="c-scroll" href="#c-numbers">Scroll <span aria-hidden="true">↓</span></a>' +
          "</div>" +
        "</section>" +

        '<div class="c-marquee" aria-hidden="true"><div class="c-marquee__track">' + marquee + marquee + "</div></div>" +

        '<section class="c-sec" id="c-numbers">' +
          '<h2 class="c-h reveal">Numbers that <em>moved</em></h2>' +
          '<div class="c-cmp">' +
            d.comparisons.map(function (c) {
              var pct = Math.max(1.2, (c.after.value / c.before.value) * 100);
              return (
                '<article class="c-cmp__card reveal">' +
                  '<p class="c-cmp__headline">' + esc(c.headline) + "</p>" +
                  "<h3>" + esc(c.title) + "</h3>" +
                  '<div class="c-bar"><span class="c-bar__label">Before</span><span class="c-bar__track"><i style="--w:100%"></i></span><span class="c-bar__val">' + esc(c.before.text) + "</span></div>" +
                  '<div class="c-bar c-bar--after"><span class="c-bar__label">After</span><span class="c-bar__track"><i style="--w:' + pct.toFixed(1) + '%"></i></span><span class="c-bar__val">' + esc(c.after.text) + "</span></div>" +
                  '<p class="c-cmp__note">' + esc(c.note) + "</p>" +
                "</article>"
              );
            }).join("") +
          "</div>" +
        "</section>" +

        '<section class="c-sec">' +
          '<h2 class="c-h reveal">The <em>climb</em></h2>' +
          '<p class="c-sub reveal">Four years, one company, two promotions.</p>' +
          '<ol class="c-climb">' +
            roles.map(function (r, i) {
              return '<li class="reveal" style="--step:' + i + '"><span class="c-climb__n">0' + (i + 1) + "</span><h3>" + esc(r.title) +
                "</h3><p>" + esc(r.period) + "</p></li>";
            }).join("") +
          "</ol>" +
          '<p class="c-now reveal">Now leading <strong>9 people</strong> — 4 platform engineers and 5 implementation engineers — and owning the architecture of the Go and PostgreSQL backend.</p>' +
        "</section>" +

        '<section class="c-sec c-sec--wide">' +
          '<h2 class="c-h reveal">Things I <em>built</em></h2>' +
          '<div class="c-reel" tabindex="0" aria-label="Projects, scroll horizontally">' +
            d.projects.map(function (p, i) {
              return (
                '<article class="c-card c-card--' + (i % 3) + '">' +
                  '<span class="c-card__n">0' + (i + 1) + "</span>" +
                  "<h3>" + esc(p.name) + "</h3>" +
                  '<p class="c-card__sub">' + esc(p.subtitle) + "</p>" +
                  "<p>" + esc(p.blurb) + "</p>" +
                  "<ul>" + p.highlights.slice(0, 3).map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
                  '<p class="c-card__stack">' + p.stack.map(esc).join(" · ") + "</p>" +
                "</article>"
              );
            }).join("") +
          "</div>" +
          '<p class="c-reel__hint" aria-hidden="true">← drag or scroll sideways →</p>' +
        "</section>" +

        '<section class="c-sec c-cta">' +
          '<h2 class="reveal">Let\'s build<br><em>something that scales.</em></h2>' +
          '<div class="c-cta__links reveal">' +
            '<a href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a>" +
            '<a href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
            (d.github ? '<a href="' + esc(d.github) + '" target="_blank" rel="noopener">GitHub ↗</a>' : "") +
            (d.resumeUrl ? '<a href="' + esc(d.resumeUrl) + '" download="' + esc(d.resumeFile || "") + '">Résumé ↓</a>' : "") +
          "</div>" +
          '<p class="c-cta__foot">Too much? <button type="button" data-goto-mode="default">Back to the overview</button> or <button type="button" data-goto-mode="developer">read it as JSON</button>.</p>' +
        "</section>" +
      "</div>";

    var reduced = api.reducedMotion();

    // Scroll reveals
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      },
      { threshold: 0.2 }
    );
    root.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    // Rotating word
    var wordEl = root.querySelector("#c-word"), wi = 0, timer = null;
    if (!reduced) {
      timer = setInterval(function () {
        wi = (wi + 1) % WORDS.length;
        wordEl.classList.add("is-out");
        setTimeout(function () {
          wordEl.textContent = WORDS[wi];
          wordEl.classList.remove("is-out");
        }, 260);
      }, 2200);
    }

    // Cursor-following glow
    var glow = root.querySelector(".c-glow"), raf = 0;
    function onMove(e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        glow.style.setProperty("--x", e.clientX + "px");
        glow.style.setProperty("--y", e.clientY + "px");
        raf = 0;
      });
    }
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });

    return function () {
      io.disconnect();
      if (timer) clearInterval(timer);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  };
})();
