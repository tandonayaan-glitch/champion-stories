(function () {
  var stories = (window.STORIES || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });

  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var search = document.getElementById("search");
  var filtersEl = document.getElementById("filters");
  var reader = document.getElementById("reader");
  var activeTag = "All";

  document.getElementById("year").textContent = new Date().getFullYear();

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function formatDate(iso) {
    var d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  function renderFilters() {
    var tags = ["All"].concat(
      Array.from(new Set(stories.map(function (s) { return s.tag; })))
    );
    filtersEl.innerHTML = "";
    tags.forEach(function (t) {
      var b = el("button", "chip", t);
      b.type = "button";
      b.setAttribute("aria-pressed", String(t === activeTag));
      b.addEventListener("click", function () {
        activeTag = t;
        renderFilters();
        renderGrid();
      });
      filtersEl.appendChild(b);
    });
  }

  function renderGrid() {
    var q = search.value.trim().toLowerCase();
    var shown = stories.filter(function (s) {
      var tagOk = activeTag === "All" || s.tag === activeTag;
      var text = (s.title + " " + s.name + " " + s.summary).toLowerCase();
      return tagOk && (!q || text.indexOf(q) !== -1);
    });

    grid.innerHTML = "";
    shown.forEach(function (s) {
      var card = el("button", "card");
      card.type = "button";
      card.appendChild(el("span", "tag", s.tag));
      card.appendChild(el("h3", null, s.title));
      card.appendChild(el("p", null, s.summary));
      card.appendChild(el("span", "name", s.name + " \u00b7 " + formatDate(s.date)));
      card.addEventListener("click", function () { openStory(s, true); });
      grid.appendChild(card);
    });
    empty.hidden = shown.length > 0;
  }

  function openStory(s, updateHash) {
    document.getElementById("reader-tag").textContent = s.tag;
    document.getElementById("reader-title").textContent = s.title;
    document.getElementById("reader-byline").textContent = s.name + " \u00b7 " + formatDate(s.date);
    var body = document.getElementById("reader-body");
    body.innerHTML = "";
    s.body.forEach(function (p) { body.appendChild(el("p", null, p)); });
    if (!reader.open) reader.showModal();
    if (updateHash) history.replaceState(null, "", "#story-" + s.id);
  }

  function closeStory() {
    if (reader.open) reader.close();
  }

  reader.addEventListener("close", function () {
    if (location.hash.indexOf("#story-") === 0) {
      history.replaceState(null, "", location.pathname + location.search + "#stories");
    }
  });
  document.getElementById("close").addEventListener("click", closeStory);
  reader.addEventListener("click", function (e) { if (e.target === reader) closeStory(); });
  search.addEventListener("input", renderGrid);

  renderFilters();
  renderGrid();

  // Deep link: index.html#story-<id> opens that story.
  var m = location.hash.match(/^#story-(.+)$/);
  if (m) {
    var found = stories.filter(function (s) { return s.id === m[1]; })[0];
    if (found) openStory(found, false);
  }
})();
