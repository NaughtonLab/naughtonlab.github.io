/* Naughton Lab v2 — shared behaviour. No dependencies. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- Header: solid after scrolling (home hero) ---- */
    var header = document.querySelector("[data-header]");
    if (header) {
      var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* ---- Mobile nav ---- */
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector("[data-nav]");
    if (toggle && nav) {
      var setOpen = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
        if (header) header.classList.toggle("is-scrolled", open || window.scrollY > 24);
      };
      toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    }

    /* ---- Theme toggle ---- */
    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var current = doc.getAttribute("data-theme") ||
          (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        var next = current === "dark" ? "light" : "dark";
        doc.setAttribute("data-theme", next);
        store("nl-theme", next);
      });
    }

    /* ---- Reveal on scroll ---- */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---- Videos: play only while visible, never with reduced motion ---- */
    var vids = document.querySelectorAll("video[data-autoplay]");
    if (vids.length && "IntersectionObserver" in window && !reduceMotion) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) {
            if (v.preload === "none") { v.preload = "auto"; }
            var p = v.play(); if (p && p.catch) p.catch(function () {});
          } else { v.pause(); }
        });
      }, { threshold: 0.25 });
      vids.forEach(function (v) { v.muted = true; vio.observe(v); });
    }

    /* ---- Research page: scroll-spy table of contents ---- */
    var tocLinks = document.querySelectorAll("[data-toc] a");
    if (tocLinks.length && "IntersectionObserver" in window) {
      var map = {};
      tocLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
      var setActive = function (id) {
        tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
        if (map[id]) {
          map[id].classList.add("is-active");
          var bar = map[id].closest("ol");
          if (bar && bar.scrollWidth > bar.clientWidth) {
            bar.scrollTo({ left: map[id].offsetLeft - 16, behavior: reduceMotion ? "auto" : "smooth" });
          }
        }
      };
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
      }, { rootMargin: "-30% 0px -60% 0px" });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) sio.observe(s); });
    }

    /* ---- Filterable lists (publications, news) ----
       Container [data-filter-root] holds:
         input[data-filter-search]           optional free-text search
         button.chip[data-filter="key"]      topic chips ("all" resets)
         [data-filter-count]                 live result count
         [data-filter-group]                 groups hidden when empty
         [data-filter-item][data-tags="a b"] filterable items          */
    document.querySelectorAll("[data-filter-root]").forEach(function (root) {
      var search = root.querySelector("[data-filter-search]");
      var chips = root.querySelectorAll("[data-filter]");
      var items = root.querySelectorAll("[data-filter-item]");
      var groups = root.querySelectorAll("[data-filter-group]");
      var count = root.querySelector("[data-filter-count]");
      var empty = root.querySelector("[data-filter-empty]");
      var noun = root.getAttribute("data-noun") || "items";
      var active = "all";
      var index = [];
      items.forEach(function (it) { index.push(it.textContent.toLowerCase().replace(/\s+/g, " ")); });

      function apply() {
        var q = search ? search.value.trim().toLowerCase() : "";
        var terms = q ? q.split(/\s+/) : [];
        var shown = 0;
        items.forEach(function (it, i) {
          var tags = (it.getAttribute("data-tags") || "").split(" ");
          var ok = (active === "all" || tags.indexOf(active) !== -1) &&
            terms.every(function (t) { return index[i].indexOf(t) !== -1; });
          it.hidden = !ok;
          if (ok) shown++;
        });
        groups.forEach(function (g) { g.hidden = !g.querySelector("[data-filter-item]:not([hidden])"); });
        if (count) count.textContent = shown + " of " + items.length + " " + noun;
        if (empty) empty.hidden = shown !== 0;
      }

      chips.forEach(function (c) {
        c.addEventListener("click", function () {
          active = c.getAttribute("data-filter");
          chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o === c)); });
          apply();
        });
      });
      if (search) {
        search.addEventListener("input", apply);
        search.addEventListener("keydown", function (e) { if (e.key === "Escape") { search.value = ""; apply(); } });
      }
      /* deep link: publications.html#topic=imaging */
      var m = location.hash.match(/topic=([\w-]+)/);
      if (m) { var pre = root.querySelector('[data-filter="' + m[1] + '"]'); if (pre) { pre.click(); return; } }
      apply();
    });

    /* ---- Footer year ---- */
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });
})();
