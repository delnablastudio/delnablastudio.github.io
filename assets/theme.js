// The light/dark button: switches away from whatever is showing now and
// remembers the choice on this device. With no choice saved, the site follows
// the device's own light or dark setting.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme");
  if (!btn) return;
  function showing() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function label() {
    btn.setAttribute("aria-label", showing() === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.title = btn.getAttribute("aria-label");
  }
  btn.addEventListener("click", function () {
    var next = showing() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  label();
})();
