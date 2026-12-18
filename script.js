(function () {
  "use strict";
  var SITE = window.SITE || {};
  var doc = document;
  doc.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Links from config ---------- */
  var ig = SITE.instagram || {};
  var yt = SITE.youtube || {};
  var fi = SITE.founderInstagram || {};
  ["igHero", "igFoot"].forEach(function (id) {
    var a = doc.getElementById(id);
    if (a && ig.url) a.href = ig.url;
  });
  [["ytFilms", yt.url], ["ytFoot", yt.url], ["founderFoot", fi.url]].forEach(function (p) {
    var a = doc.getElementById(p[0]);
    if (a && p[1]) a.href = p[1];
  });
  var igHero = doc.getElementById("igHero");
  if (igHero && ig.handle) igHero.textContent = "Follow @" + ig.handle;
  var mail = doc.getElementById("mailFoot");
  if (mail && SITE.contactEmail) mail.href = "mailto:" + SITE.contactEmail;
  doc.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Header + mobile menu ---------- */
  var header = doc.getElementById("header");
  var nav = doc.getElementById("nav");
  var menuBtn = doc.getElementById("menuBtn");
  function onScroll() { header.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  function setMenu(open) {
    nav.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Scroll reveal ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      if (en.target.id === "burn") en.target.classList.add("lit");
      io.unobserve(en.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }) : null;
  $$(".reveal").forEach(function (n) { io ? io.observe(n) : n.classList.add("in", "lit"); });

  // Timeline dots light up as they scroll into view.
  var tio = io && new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add("lit"); });
  }, { threshold: 0.6 });
  $$(".timeline li").forEach(function (li) { tio ? tio.observe(li) : li.classList.add("lit"); });

  /* ---------- Hero spotlight ---------- */
  var hero = $(".hero");
  var light = $(".hero-light");
  function setLight(x, y) { light.style.setProperty("--mx", x + "%"); light.style.setProperty("--my", y + "%"); }
  if (!reduce) {
    var fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        setLight(((e.clientX - r.left) / r.width * 100).toFixed(1), ((e.clientY - r.top) / r.height * 100).toFixed(1));
      });
    } else {
      var t0 = performance.now();
      (function drift(t) {
        var s = (t - t0) / 4200;
        setLight((50 + Math.sin(s) * 24).toFixed(1), (36 + Math.cos(s * 0.8) * 16).toFixed(1));
        requestAnimationFrame(drift);
      })(t0);
    }
  }

  /* ---------- Films reel ---------- */
  var reel = doc.getElementById("reel");
  var films = SITE.films || [];
  films.forEach(function (f, i) {
    var li = el("li", "film");
    var playable = f.embed || f.url || yt.url || ig.url;
    var where = f.url && f.url.indexOf("instagram") !== -1 ? "Instagram" : "YouTube";
    var b = el(f.embed ? "button" : "a", "film-btn");
    if (f.embed) { b.type = "button"; b.dataset.embed = f.embed; }
    else { b.href = playable; b.target = "_blank"; b.rel = "noopener"; }
    var top = el("span", "film-top");
    top.appendChild(el("span", null, "Season 1"));
    top.appendChild(el("span", null, f.sport || "Boxing"));
    var no = el("span", "film-no", String(i + 1).padStart(2, "0"));
    var meta = el("span", "film-meta");
    meta.appendChild(el("span", "film-title" + (f.title ? "" : " empty"), f.title || "Film " + String(i + 1).padStart(2, "0")));
    meta.appendChild(el("span", "film-who", f.athlete || (f.title ? "" : "Part of the series")));
    var play = el("span", "film-play");
    play.appendChild(el("i"));
    play.appendChild(doc.createTextNode(f.embed ? "Play film" : "Watch on " + where));
    meta.appendChild(play);
    b.appendChild(top); b.appendChild(no); b.appendChild(meta);
    li.appendChild(b);
    reel.appendChild(li);
  });
  function scrollReel(dir) { reel.scrollBy({ left: dir * 320, behavior: reduce ? "auto" : "smooth" }); }
  doc.getElementById("reelPrev").addEventListener("click", function () { scrollReel(-1); });
  doc.getElementById("reelNext").addEventListener("click", function () { scrollReel(1); });

  var player = doc.getElementById("player");
  var frame = doc.getElementById("playerFrame");
  reel.addEventListener("click", function (e) {
    var b = e.target.closest("button.film-btn");
    if (!b) return;
    frame.src = b.dataset.embed;
    player.showModal();
  });
  function closePlayer() { if (player.open) player.close(); }
  player.addEventListener("close", function () { frame.src = "about:blank"; });
  doc.getElementById("playerClose").addEventListener("click", closePlayer);
  player.addEventListener("click", function (e) { if (e.target === player) closePlayer(); });

  /* ---------- Lamp (low-light reveal) ---------- */
  var lamp = doc.getElementById("lamp");
  var range = doc.getElementById("lampRange");
  function setRadius(v) { lamp.style.setProperty("--lr", (14 + v * 0.7).toFixed(1) + "%"); }
  setRadius(range.value);
  range.addEventListener("input", function () { setRadius(range.value); });
  function moveLamp(e) {
    var r = lamp.getBoundingClientRect();
    lamp.style.setProperty("--lx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
    lamp.style.setProperty("--ly", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
  }
  lamp.addEventListener("pointermove", moveLamp);
  lamp.addEventListener("pointerdown", moveLamp);

  /* ---------- Gallery ---------- */
  var masonry = doc.getElementById("masonry");
  var filterBox = doc.getElementById("galleryFilters");
  var gallery = SITE.gallery || [];
  var labels = { all: "All", cinema: "Cinema", moments: "Moments", portraits: "Portraits", family: "Family" };
  gallery.forEach(function (g, i) {
    var b = el("button", "shot");
    b.type = "button";
    b.dataset.cat = g.cat;
    b.dataset.lightbox = "gallery";
    b.dataset.src = "assets/img/" + g.file + ".webp";
    b.dataset.alt = g.alt;
    b.setAttribute("aria-label", "Open photo: " + g.alt);
    var img = new Image();
    img.src = "assets/img/" + g.file + "-t.webp";
    img.alt = g.alt;
    img.width = g.w; img.height = g.h;
    img.loading = "lazy";
    img.decoding = "async";
    b.appendChild(img);
    masonry.appendChild(b);
  });
  var cats = ["all"].concat(Array.from(new Set(gallery.map(function (g) { return g.cat; }))));
  cats.forEach(function (c) {
    var b = el("button", "chip", labels[c] || c);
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

  /* ---------- Lightbox (gallery + exhibition) ---------- */
  var lb = doc.getElementById("lightbox");
  var lbImg = doc.getElementById("lbImg");
  var lbCap = doc.getElementById("lbCap");
  var lbPrev = doc.getElementById("lbPrev");
  var lbNext = doc.getElementById("lbNext");
  var group = [], idx = 0, lastTrigger = null;

  function show(i) {
    idx = (i + group.length) % group.length;
    var it = group[idx];
    lbImg.src = it.dataset.src;
    lbImg.alt = it.dataset.alt || "";
    lbCap.textContent = it.dataset.alt || "";
    var multi = group.length > 1;
    lbPrev.hidden = lbNext.hidden = !multi;
  }
  function openLb(trigger) {
    var name = trigger.dataset.lightbox;
    group = $$('[data-lightbox="' + name + '"]').filter(function (n) { return !n.classList.contains("hide"); });
    lastTrigger = trigger;
    show(group.indexOf(trigger));
    lb.showModal();
  }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-lightbox]");
    if (t) openLb(t);
  });
  function closeLb() { if (lb.open) lb.close(); }
  lb.addEventListener("close", function () { lbImg.removeAttribute("src"); if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });
  doc.getElementById("lbClose").addEventListener("click", closeLb);
  lbPrev.addEventListener("click", function () { show(idx - 1); });
  lbNext.addEventListener("click", function () { show(idx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" && group.length > 1) show(idx - 1);
    if (e.key === "ArrowRight" && group.length > 1) show(idx + 1);
  });
  // swipe
  var sx = null;
  lb.addEventListener("pointerdown", function (e) { sx = e.clientX; });
  lb.addEventListener("pointerup", function (e) {
    if (sx == null || group.length < 2) { sx = null; return; }
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- Nominate form (opens the visitor's email app) ---------- */
  var sportSel = doc.getElementById("sportSelect");
  sportSel.appendChild(new Option("Choose a sport", "", true, true));
  sportSel.options[0].disabled = true;
  (SITE.sports || []).forEach(function (s) { sportSel.appendChild(new Option(s, s)); });

  var form = doc.getElementById("nominateForm");
  var note = doc.getElementById("formNote");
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
    var body =
      "Nomination for Champion Stories\n\n" +
      "Sport: " + d.get("sport") + "\n" +
      "Who: " + d.get("who") + "\n\n" +
      "Why their story matters:\n" + d.get("why") + "\n\n" +
      "From: " + d.get("name");
    var href = "mailto:" + (SITE.contactEmail || "") +
      "?subject=" + encodeURIComponent("Champion nomination: " + d.get("who")) +
      "&body=" + encodeURIComponent(body);
    note.textContent = "Opening your email app. Just press send.";
    window.location.href = href;
  });
})();
