/*
 * Developer mode — the portfolio as an API you can explore.
 * Left: endpoints. Centre: syntax-highlighted response. Bottom: a working terminal.
 */
(function () {
  "use strict";
  window.PortfolioModes = window.PortfolioModes || {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Tokenise raw JSON, escaping each piece, so strings are never double-handled.
  function highlight(json) {
    var re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
    var out = "", last = 0, m;
    while ((m = re.exec(json))) {
      out += esc(json.slice(last, m.index));
      if (m[1]) out += m[2] ? '<span class="t-key">' + esc(m[1]) + "</span>" + m[2] : '<span class="t-str">' + esc(m[1]) + "</span>";
      else if (m[3]) out += '<span class="t-lit">' + m[3] + "</span>";
      else out += '<span class="t-num">' + m[4] + "</span>";
      last = re.lastIndex;
    }
    return out + esc(json.slice(last));
  }

  function lines(html) {
    return html.split("\n").map(function (l) { return '<span class="ln">' + (l || " ") + "</span>"; }).join("");
  }

  function buildEndpoints(d) {
    var links = { email: d.email, linkedin: d.linkedin };
    if (d.github) links.github = d.github;
    if (d.resumeUrl) links.resume = d.resumeUrl;

    return [
      {
        method: "GET", path: "/v1/whoami", desc: "Who is this",
        body: {
          name: d.name, role: d.role, company: d.company, location: d.location,
          years_experience: 4, promotions: 2,
          summary: d.summary[0],
          focus: ["backend architecture", "multi-tenant platforms", "event-driven systems", "production AI agents"],
          links: links,
        },
      },
      {
        method: "GET", path: "/v1/experience", desc: "Roles and scope",
        body: {
          company: d.experience.company, location: d.experience.location, about: d.experience.about,
          roles: d.experience.roles.map(function (r) { return { title: r.title, period: r.period, current: !!r.current }; }),
          team: { size: 9, platform_engineers: 4, implementation_engineers: 5 },
          leadership: d.experience.leadership,
        },
      },
      {
        method: "GET", path: "/v1/projects", desc: "What I built",
        body: {
          count: d.projects.length,
          data: d.projects.map(function (p) {
            return { id: p.id, name: p.name, subtitle: p.subtitle, stack: p.stack, highlights: p.highlights };
          }),
        },
      },
      {
        method: "GET", path: "/v1/impact", desc: "Measured results",
        body: {
          query_optimization: { target: "pipeline run-list query", before_ms: 8300, after_ms: 6, improvement: "99.9%", dataset: "3,700 runs", note: "local benchmark" },
          agent_cost: { before_usd: 1.29, after_usd: 0.13, change: "moved to Sonnet at low effort", eval_pass_rate_regression: false },
          prompt_caching: { input_token_reduction: "~39%", cached_token_discount: "up to 90% from turn two" },
          multi_tenancy: { tenants: 5, new_backend_code_per_tenant_app: 0 },
        },
      },
      {
        method: "GET", path: "/v1/skills", desc: "Tools of the trade",
        body: d.skills.reduce(function (acc, g) {
          acc[g.group.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "")] = g.items;
          return acc;
        }, {}),
      },
      { method: "GET", path: "/v1/architecture", desc: "Platform, simplified", type: "text/plain", text: d.architecture.replace(/^\n/, "") },
      {
        method: "GET", path: "/v1/education", desc: "Degree",
        body: { school: d.education.school, degree: d.education.degree, year: Number(d.education.year), score: d.education.score },
      },
      {
        method: "POST", path: "/v1/contact", desc: "Start a conversation", status: "201 Created",
        body: { status: "accepted", message: "Happy to talk — backend, platforms, or agents.", reply_to: d.email, linkedin: d.linkedin, location: d.location },
      },
    ];
  }

  window.PortfolioModes.developer = function (root, d, api) {
    var endpoints = buildEndpoints(d);
    var active = 0;
    var history = [], histIdx = -1;

    root.innerHTML =
      '<div class="v-shell">' +
        '<header class="v-bar">' +
          '<span class="v-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="v-title">bhanusai@portfolio <b>~/api</b></span>' +
        "</header>" +
        '<nav class="v-side" aria-label="Endpoints">' +
          '<p class="v-side__h">Endpoints</p>' +
          "<ul>" +
            endpoints.map(function (e, i) {
              return '<li><button type="button" data-ep="' + i + '"><span class="v-m v-m--' + e.method.toLowerCase() + '">' + e.method +
                '</span><span class="v-p">' + esc(e.path) + '</span><span class="v-d">' + esc(e.desc) + "</span></button></li>";
            }).join("") +
            (d.resumeUrl
              ? '<li class="v-dl"><a href="' + esc(d.resumeUrl) + '" download="' + esc(d.resumeFile || "") + '"><span class="v-m">↓</span><span class="v-p">resume.pdf</span><span class="v-d">Download the PDF</span></a></li>'
              : "") +
          "</ul>" +
          '<p class="v-side__tip">Tip: press <kbd>/</kbd> to focus the terminal, then type <kbd>help</kbd>.</p>' +
        "</nav>" +
        '<main class="v-main">' +
          '<div class="v-req"><span class="v-m" id="v-method"></span><code id="v-url"></code><span class="v-status" id="v-status"></span></div>' +
          '<pre class="v-code" id="v-code" tabindex="0" aria-label="Response body"></pre>' +
        "</main>" +
        '<section class="v-term" aria-label="Terminal">' +
          '<div class="v-term__out" id="v-out" aria-live="polite"></div>' +
          '<form class="v-term__in" id="v-form" autocomplete="off">' +
            '<label for="v-input"><span class="sr-only">Terminal command</span><span aria-hidden="true">guest@bk:~$</span></label>' +
            '<input id="v-input" type="text" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="type help">' +
          "</form>" +
        "</section>" +
      "</div>";

    var $ = function (id) { return root.querySelector(id); };
    var code = $("#v-code"), out = $("#v-out"), input = $("#v-input");
    var epButtons = root.querySelectorAll("[data-ep]");

    function show(i) {
      active = i;
      var e = endpoints[i];
      epButtons.forEach(function (b, j) { b.classList.toggle("is-active", j === i); });
      var m = $("#v-method");
      m.textContent = e.method;
      m.className = "v-m v-m--" + e.method.toLowerCase();
      $("#v-url").textContent = e.path;
      var ms = 4 + Math.floor(Math.random() * 5);
      $("#v-status").innerHTML = '<b>' + (e.status || "200 OK") + "</b> · " + ms + " ms · " + (e.type || "application/json");
      code.classList.toggle("is-text", !!e.text);
      code.innerHTML = e.text ? esc(e.text) : lines(highlight(JSON.stringify(e.body, null, 2)));
      code.scrollTop = 0;
    }

    function print(html, cls) {
      var div = document.createElement("div");
      div.className = "v-line" + (cls ? " " + cls : "");
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    function downloadResume() {
      var a = document.createElement("a");
      a.href = d.resumeUrl;
      a.download = d.resumeFile || "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    function findEndpoint(arg) {
      if (!arg) return -1;
      var a = arg.toLowerCase().replace(/^\/?(v1\/)?/, "").replace(/\.json$/, "");
      for (var i = 0; i < endpoints.length; i++) {
        if (endpoints[i].path.replace("/v1/", "") === a) return i;
      }
      return -1;
    }

    var HELP = [
      ["help", "show this list"],
      ["ls", "list endpoints"],
      ["curl &lt;endpoint&gt;", "fetch an endpoint, e.g. curl /v1/projects"],
      ["whoami", "the short version"],
      ["stack", "languages and infrastructure"],
      ["contact", "how to reach me"],
      ["resume", "download my résumé (PDF)"],
      ["open linkedin|email", "open a link"],
      ["mode default|creative", "switch viewing mode"],
      ["clear", "clear the terminal"],
    ];

    function run(raw) {
      var cmd = raw.trim();
      if (!cmd) return;
      print('<span class="v-prompt">guest@bk:~$</span> ' + esc(cmd));
      var parts = cmd.split(/\s+/);
      var name = parts[0].toLowerCase();
      var arg = parts.filter(function (p, i) { return i > 0 && p.charAt(0) !== "-"; }).pop();

      switch (name) {
        case "help":
          print(HELP.map(function (h) { return '<span class="v-cmd">' + h[0] + "</span>  " + h[1]; }).join("\n"));
          break;
        case "ls":
          print(endpoints.map(function (e) { return e.method.padEnd(5) + e.path; }).join("\n"));
          break;
        case "curl": case "cat": case "get": case "http": {
          var i = findEndpoint(arg);
          if (i === -1) { print("404 Not Found — try <span class=\"v-cmd\">ls</span>", "is-err"); break; }
          show(i);
          print('<span class="v-ok">' + (endpoints[i].status || "200 OK") + "</span> " + endpoints[i].path + " → rendered above");
          break;
        }
        case "whoami":
          print(esc(d.name) + " — " + esc(d.role) + "\n" + esc(d.company) + ", " + esc(d.location));
          break;
        case "stack":
          print(d.skills.map(function (g) { return '<span class="v-cmd">' + esc(g.group) + ":</span> " + esc(g.items.join(", ")); }).join("\n"));
          break;
        case "contact":
          print("email     " + esc(d.email) + "\nlinkedin  " + esc(d.linkedin));
          break;
        case "resume": case "cv": case "wget":
          if (!d.resumeUrl) { print("no résumé published", "is-err"); break; }
          downloadResume();
          print('<span class="v-ok">200 OK</span> downloading ' + esc(d.resumeFile || "resume.pdf") + "…");
          break;
        case "open":
          if (arg === "linkedin") { window.open(d.linkedin, "_blank", "noopener"); print("opening linkedin…"); }
          else if (arg === "email" || arg === "mail") { window.location.href = "mailto:" + d.email; print("opening mail client…"); }
          else print("usage: open linkedin|email", "is-err");
          break;
        case "mode":
          if (arg === "default" || arg === "overview") api.setMode("default");
          else if (arg === "creative") api.setMode("creative");
          else if (arg === "developer" || arg === "dev") print("already here.");
          else print("usage: mode default|creative", "is-err");
          break;
        case "clear":
          out.innerHTML = "";
          break;
        case "sudo":
          print("guest is not in the sudoers file. This incident will be reported to… nobody. Try <span class=\"v-cmd\">contact</span> instead.");
          break;
        case "exit":
          api.setMode("default");
          break;
        default:
          print("command not found: " + esc(name) + " — type <span class=\"v-cmd\">help</span>", "is-err");
      }
    }

    epButtons.forEach(function (b) {
      b.addEventListener("click", function () { show(Number(b.dataset.ep)); });
    });

    $("#v-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value;
      if (v.trim()) { history.push(v); histIdx = history.length; }
      input.value = "";
      run(v);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && history.length) {
        e.preventDefault();
        histIdx = Math.max(0, histIdx - 1);
        input.value = history[histIdx];
      } else if (e.key === "ArrowDown" && history.length) {
        e.preventDefault();
        histIdx = Math.min(history.length, histIdx + 1);
        input.value = history[histIdx] || "";
      }
    });

    function onKey(e) {
      if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    }
    document.addEventListener("keydown", onKey);
    root.querySelector(".v-term").addEventListener("click", function (e) {
      if (!window.getSelection().toString() && e.target.tagName !== "A") input.focus();
    });

    print("Welcome. This portfolio is also an API — pick an endpoint, or type <span class=\"v-cmd\">help</span>." +
      (d.resumeUrl ? " Want the PDF? Type <span class=\"v-cmd\">resume</span>." : ""), "is-dim");
    show(0);

    return function () { document.removeEventListener("keydown", onKey); };
  };
})();
