/* Naughton Lab v3. Two behaviours only: list filtering and in-view video playback. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    /* Videos play only while on screen, and not at all with reduced motion. */
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var vids = document.querySelectorAll("video[data-autoplay]");
    if (vids.length && "IntersectionObserver" in window && !still) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) {
            if (v.preload === "none") v.preload = "auto";
            var p = v.play(); if (p && p.catch) p.catch(function () {});
          } else { v.pause(); }
        });
      }, { threshold: 0.25 });
      vids.forEach(function (v) { v.muted = true; io.observe(v); });
    } else {
      vids.forEach(function (v) { v.controls = true; });
    }

    /* Filterable lists (news, publications).
       [data-filter-root] holds an optional input[data-filter-search], buttons with
       data-filter="key" ("all" resets), [data-filter-count], [data-filter-group]
       sections that hide when empty, and [data-filter-item][data-tags="a b"] rows. */
    document.querySelectorAll("[data-filter-root]").forEach(function (root) {
      var search = root.querySelector("[data-filter-search]");
      var buttons = root.querySelectorAll("[data-filter]");
      var items = root.querySelectorAll("[data-filter-item]");
      var groups = root.querySelectorAll("[data-filter-group]");
      var count = root.querySelector("[data-filter-count]");
      var empty = root.querySelector("[data-filter-empty]");
      var noun = root.getAttribute("data-noun") || "items";
      var active = "all";
      var text = [];
      items.forEach(function (it) { text.push(it.textContent.toLowerCase().replace(/\s+/g, " ")); });

      function apply() {
        var terms = search && search.value.trim() ? search.value.trim().toLowerCase().split(/\s+/) : [];
        var shown = 0;
        items.forEach(function (it, i) {
          var tags = (it.getAttribute("data-tags") || "").split(" ");
          var ok = (active === "all" || tags.indexOf(active) !== -1) &&
            terms.every(function (t) { return text[i].indexOf(t) !== -1; });
          it.hidden = !ok;
          if (ok) shown++;
        });
        groups.forEach(function (g) { g.hidden = !g.querySelector("[data-filter-item]:not([hidden])"); });
        if (count) count.textContent = shown === items.length ? items.length + " " + noun : shown + " of " + items.length + " " + noun;
        if (empty) empty.hidden = shown !== 0;
      }

      buttons.forEach(function (b) {
        b.addEventListener("click", function () {
          active = b.getAttribute("data-filter");
          buttons.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
          apply();
        });
      });
      if (search) search.addEventListener("input", apply);
      apply();
    });
  });
})();
