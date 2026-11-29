// Specials page filters: lab, field, Lean, signed. Progressive enhancement: without JavaScript the
// filter bar stays hidden and the full list shows. One choice per group; groups combine (AND).
(function () {
  var bar = document.getElementById("sp-filters");
  if (!bar) return;
  var items = Array.prototype.slice.call(document.querySelectorAll(".sp-item"));
  var months = Array.prototype.slice.call(document.querySelectorAll(".sp-month"));
  var shown = document.getElementById("sp-shown");
  var none = document.getElementById("sp-none");
  var reset = document.getElementById("sp-reset");
  var state = { lab: "", field: "", lean: "", signed: "" };
  bar.hidden = false;

  function apply() {
    var n = 0;
    items.forEach(function (li) {
      var ok = Object.keys(state).every(function (k) {
        return !state[k] || li.getAttribute("data-" + k) === state[k];
      });
      li.hidden = !ok;
      if (ok) n++;
    });
    months.forEach(function (sec) {
      var c = sec.querySelectorAll(".sp-item:not([hidden])").length;
      sec.hidden = c === 0;
      var num = sec.querySelector(".sp-count .n"), word = sec.querySelector(".sp-count .w");
      if (num) num.textContent = c;
      if (word) word.textContent = c === 1 ? "special" : "specials";
    });
    shown.textContent = n;
    none.hidden = n !== 0;
    reset.hidden = !Object.keys(state).some(function (k) { return state[k]; });
  }

  function press(group, value) {
    state[group] = value;
    bar.querySelectorAll('.fchip[data-filter="' + group + '"]').forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-value") === value ? "true" : "false");
    });
  }

  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b === reset) {
      Object.keys(state).forEach(function (k) { press(k, ""); });
    } else if (b.hasAttribute("data-filter")) {
      var g = b.getAttribute("data-filter"), v = b.getAttribute("data-value");
      press(g, state[g] === v ? "" : v);
    }
    apply();
  });

  // A link to one card (#go01) or a batch (#go01-06-cogentic-2026-11-25) always lands on a visible card.
  window.addEventListener("hashchange", function () {
    var t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var li = t && t.closest && t.closest(".sp-item");
    if (li && li.hidden) { Object.keys(state).forEach(function (k) { press(k, ""); }); apply(); li.scrollIntoView(); }
  });
})();
