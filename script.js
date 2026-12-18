(function () {
  "use strict";
  var SITE = window.SITE || {};
  var doc = document;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var byId = function (id) { return doc.getElementById(id); };

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Links from config ---------- */
  var ig = SITE.instagram || {};
  var yt = SITE.youtube || {};
  [["igHero", ig.url], ["igFoot", ig.url], ["ytFilms", yt.url], ["ytFoot", yt.url]].forEach(function (p) {
    var a = byId(p[0]);
    if (a && p[1]) a.href = p[1];
  });
  var igHero = byId("igHero");
  if (igHero && ig.handle) igHero.textContent = "Follow @" + ig.handle;
  ["mailFoot", "mailInline"].forEach(function (id) {
    var a = byId(id);
    if (!a || !SITE.contactEmail) return;
    a.href = "mailto:" + SITE.contactEmail;
    if (id === "mailInline") a.textContent = SITE.contactEmail;
  });
  var yr = byId("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  var nav = byId("nav");
  var menuBtn = byId("menuBtn");
  var header = byId("header");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Films ---------- */
  var films = SITE.films || [];
  var player = byId("player");
  var frame = byId("playerFrame");
  var thumb = function (f) { return "assets/films/" + f.id + ".webp"; };

  function openFilm(f) {
    frame.src = "https://www.youtube-nocookie.com/embed/" + f.id + "?autoplay=1&rel=0&modestbranding=1";
    byId("playerTitle").textContent = f.title + (f.athlete ? " | " + f.athlete : "");
    byId("playerYt").href = "https://www.youtube.com/watch?v=" + f.id;
    player.showModal();
  }

  var filmGrid = byId("filmGrid");
  var heroFeature = byId("heroFeature");
  if (filmGrid) {
    var featured = films.filter(function (f) { return f.featured; })[0] || films[0];
    if (heroFeature && featured) {
      var fb = el("button", "feature");
      fb.type = "button";
      fb.setAttribute("aria-label", "Play " + featured.title);
      var fi = new Image();
      fi.src = thumb(featured); fi.alt = ""; fi.width = 960; fi.height = 540; fi.draggable = false;
      fb.appendChild(fi);
      fb.appendChild(el("span", "shade"));
      fb.appendChild(el("span", "tag", "Watch now"));
      fb.appendChild(el("span", "play"));
      var meta = el("span", "meta");
      meta.appendChild(el("strong", null, featured.title));
      meta.appendChild(el("span", null, featured.athlete));
      fb.appendChild(meta);
      fb.addEventListener("click", function () { openFilm(featured); });
      heroFeature.appendChild(fb);
    }
    films.forEach(function (f) {
      var li = el("li");
      var b = el("button", "film-card");
      b.type = "button";
      var th = el("span", "film-thumb");
      var img = new Image();
      img.src = thumb(f); img.alt = ""; img.width = 960; img.height = 540;
      img.loading = "lazy"; img.decoding = "async"; img.draggable = false;
      th.appendChild(img);
      th.appendChild(el("span", "play"));
      if (f.mins) th.appendChild(el("span", "film-time", f.mins + " min"));
      b.appendChild(th);
      b.appendChild(el("span", "film-title", f.title));
      if (f.athlete) b.appendChild(el("span", "film-who", f.athlete));
      b.setAttribute("aria-label", "Play " + f.title + (f.athlete ? ", " + f.athlete : ""));
      b.addEventListener("click", function () { openFilm(f); });
      li.appendChild(b);
      filmGrid.appendChild(li);
    });
  }
  if (player) {
    var closePlayer = function () { if (player.open) player.close(); };
    player.addEventListener("close", function () { frame.src = "about:blank"; });
    byId("playerClose").addEventListener("click", closePlayer);
    player.addEventListener("click", function (e) { if (e.target === player) closePlayer(); });
  }

  /* ---------- Photo gallery ---------- */
  var masonry = byId("masonry");
  var filterBox = byId("galleryFilters");
  if (masonry) {
    var featuredOnly = masonry.hasAttribute("data-featured");
    var list = (SITE.gallery || []).filter(function (g) { return !featuredOnly || g.featured; });
    var labels = { all: "All", cinema: "Cinema", moments: "Moments", portraits: "Portraits", family: "Family" };
    list.forEach(function (g) {
      var b = el("button", "shot");
      b.type = "button";
      b.dataset.cat = g.cat;
      b.dataset.lightbox = "gallery";
      b.dataset.src = "assets/img/" + g.file + ".webp";
      b.dataset.alt = g.alt;
      b.setAttribute("aria-label", "Open photo: " + g.alt);
      var img = new Image();
      img.src = "assets/img/" + g.file + "-t.webp";
      img.alt = g.alt; img.width = g.w; img.height = g.h;
      img.loading = "lazy"; img.decoding = "async"; img.draggable = false;
      b.appendChild(img);
      masonry.appendChild(b);
    });
    if (filterBox) {
      var counts = {};
      list.forEach(function (g) { counts[g.cat] = (counts[g.cat] || 0) + 1; });
      ["all"].concat(Object.keys(counts)).forEach(function (c) {
        var b = el("button", "chip", (labels[c] || c) + " ");
        b.appendChild(el("span", "chip-n", String(c === "all" ? list.length : counts[c])));
        b.type = "button";
        b.dataset.cat = c;
        b.setAttribute("aria-pressed", String(c === "all"));
        filterBox.appendChild(b);
      });
      filterBox.addEventListener("click", function (e) {
        var b = e.target.closest(".chip");
        if (!b) return;
        $$(".chip", filterBox).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
        $$(".shot", masonry).forEach(function (s) {
          s.classList.toggle("hide", b.dataset.cat !== "all" && s.dataset.cat !== b.dataset.cat);
        });
      });
    }
  }

  /* ---------- Cinema (film posters and stills) ---------- */
  var cinemaGrid = byId("cinemaGrid");
  if (cinemaGrid) {
    (SITE.cinema || []).forEach(function (g) {
      var b = el("button", "shot");
      b.type = "button";
      b.dataset.lightbox = "cinema";
      b.dataset.src = "assets/cinema/" + g.file + ".webp";
      b.dataset.alt = g.alt;
      b.setAttribute("aria-label", "Open image: " + g.alt);
      var img = new Image();
      img.src = b.dataset.src;
      img.alt = g.alt; img.width = g.w; img.height = g.h;
      img.loading = "lazy"; img.decoding = "async"; img.draggable = false;
      b.appendChild(img);
      cinemaGrid.appendChild(b);
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = byId("lightbox");
  if (lb) {
    var lbImg = byId("lbImg"), lbCap = byId("lbCap"), lbPrev = byId("lbPrev"), lbNext = byId("lbNext");
    var group = [], idx = 0, lastTrigger = null;
    var show = function (i) {
      idx = (i + group.length) % group.length;
      var it = group[idx];
      lbImg.src = it.dataset.src;
      lbImg.alt = it.dataset.alt || "";
      lbCap.textContent = it.dataset.alt || "";
      lbPrev.hidden = lbNext.hidden = group.length < 2;
    };
    doc.addEventListener("click", function (e) {
      var t = e.target.closest("[data-lightbox]");
      if (!t) return;
      group = $$('[data-lightbox="' + t.dataset.lightbox + '"]').filter(function (n) { return !n.classList.contains("hide"); });
      lastTrigger = t;
      show(group.indexOf(t));
      lb.showModal();
    });
    var closeLb = function () { if (lb.open) lb.close(); };
    lb.addEventListener("close", function () { lbImg.removeAttribute("src"); if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });
    byId("lbClose").addEventListener("click", closeLb);
    lbPrev.addEventListener("click", function () { show(idx - 1); });
    lbNext.addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" && group.length > 1) show(idx - 1);
      if (e.key === "ArrowRight" && group.length > 1) show(idx + 1);
    });
    var sx = null;
    lb.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    lb.addEventListener("pointerup", function (e) {
      if (sx == null || group.length < 2) { sx = null; return; }
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Photo protection ----------
   * Deterrents only. The watermark is baked into the image files themselves;
   * this blocks right-click save, drag-out and long-press save. */
  doc.addEventListener("contextmenu", function (e) {
    if (e.target.closest && e.target.closest("img, .shot, .lightbox, .exhibit-poster, .exhibit-photo, .founder-photo")) e.preventDefault();
  });
  doc.addEventListener("dragstart", function (e) {
    if (e.target.tagName === "IMG") e.preventDefault();
  });

  /* ---------- Nominate form (opens the visitor's email app) ---------- */
  var sportSel = byId("sportSelect");
  var form = byId("nominateForm");
  if (sportSel && form) {
    var note = byId("formNote");
    sportSel.appendChild(new Option("Choose a sport", "", true, true));
    sportSel.options[0].disabled = true;
    (SITE.sports || []).forEach(function (s) { sportSel.appendChild(new Option(s, s)); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = false;
      $$("input, select, textarea", form).forEach(function (f) {
        var invalid = !f.value.trim();
        f.classList.toggle("invalid", invalid);
        if (invalid) bad = true;
      });
      if (bad) { note.textContent = "Please fill in every field."; return; }
      var d = new FormData(form);
      var body = "Nomination for The Champion Stories\n\nSport: " + d.get("sport") + "\nWho: " + d.get("who") +
        "\n\nWhy their story matters:\n" + d.get("why") + "\n\nFrom: " + d.get("name");
      note.textContent = "Opening your email app. Just press send.";
      window.location.href = "mailto:" + (SITE.contactEmail || "") +
        "?subject=" + encodeURIComponent("Nomination: " + d.get("who")) + "&body=" + encodeURIComponent(body);
    });
  }
})();
