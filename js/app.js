/*
 * App shell: owns the mode switcher and swaps renderers.
 *
 * - Everyone lands on the default "Overview" mode.
 * - ?mode=developer / ?mode=creative deep-links to a mode (shareable).
 * - A visitor's choice is remembered for the browser session only.
 * - Keys 1 / 2 / 3 switch modes when focus is not in a text field.
 */
(function () {
  "use strict";

  var MODES = ["default", "developer", "creative"];
  var THEME = { default: "#f7f5f0", developer: "#0b0e14", creative: "#0d0b14" };
  var root = document.getElementById("app");
  var buttons = document.querySelectorAll("[data-set-mode]");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var current = null;
  var cleanup = null;

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initialMode() {
    var fromUrl = new URLSearchParams(window.location.search).get("mode");
    if (MODES.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var saved = sessionStorage.getItem("portfolio-mode");
      if (MODES.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage unavailable */ }
    return "default";
  }

  function remember(mode) {
    try { sessionStorage.setItem("portfolio-mode", mode); } catch (e) { /* ignore */ }
    var url = new URL(window.location.href);
    if (mode === "default") url.searchParams.delete("mode");
    else url.searchParams.set("mode", mode);
    url.hash = "";
    history.replaceState(null, "", url);
  }

  function swap(mode) {
    if (typeof cleanup === "function") cleanup();
    cleanup = null;
    root.innerHTML = "";
    document.documentElement.dataset.mode = mode;
    if (metaTheme) metaTheme.setAttribute("content", THEME[mode]);
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setMode === mode));
    });
    window.scrollTo(0, 0);
    cleanup = window.PortfolioModes[mode](root, window.PORTFOLIO, api) || null;
  }

  function setMode(mode) {
    if (MODES.indexOf(mode) === -1) mode = "default";
    if (mode === current) return;
    var first = current === null;
    current = mode;
    if (!first) remember(mode);
    if (!first && document.startViewTransition && !reducedMotion()) {
      document.startViewTransition(function () { swap(mode); });
    } else {
      swap(mode);
    }
  }

  var api = { setMode: setMode, modes: MODES, reducedMotion: reducedMotion };

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.dataset.setMode); });
  });

  // In-content links such as <button data-goto-mode="developer">
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-goto-mode]");
    if (t) { e.preventDefault(); setMode(t.dataset.gotoMode); }
  });

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var el = document.activeElement;
    if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
    var idx = ["1", "2", "3"].indexOf(e.key);
    if (idx !== -1) setMode(MODES[idx]);
  });

  setMode(initialMode());
})();
