/* Case studies page: every project in js/projects.js, grouped by category. */
(function () {
  var list = document.getElementById("cs-list");
  var rot = [-0.6, 0.5, -0.3, 0.6, -0.4];
  var groups = [];
  window.PROJECTS.forEach(function (p, i) {
    var g = groups.find(function (x) { return x.name === p.category; });
    if (!g) groups.push(g = { name: p.category, items: [] });
    g.items.push(i);
  });
  // empty slots always go last
  var rank = function (g) { return g.name === "Fall 2026" ? -1 : g.name === "Coming Soon" ? 1 : 0; }; // newest semester first
  groups.sort(function (a, b) { return rank(a) - rank(b); });

  function row(p, i) {
    var cover = p.cover
      ? '<span class="cs-cover cut" style="--r:' + (i % 2 ? 2 : -2) + 'deg"><span class="paper"><img src="' + p.cover + '" alt="" loading="lazy"></span></span>'
      : '<span class="cs-cover cut" style="--r:' + (i % 2 ? 2 : -2) + 'deg"><span class="paper"><span class="ph"><span>cover image</span></span></span></span>';
    return '<a class="cs-row sketch reveal' + (p.placeholder ? " is-empty" : "") + '" style="--r:' + rot[i % 5] + 'deg" href="' + (p.placeholder ? "project.html?p=" + p.slug : "work/" + p.slug + ".html") + '">' +
      '<span class="mini-record" data-i="' + i + '">' + window.recordMarkup(p, { photo: true }) + '</span>' +
      '<div><h2>' + p.title + '</h2>' +
      '<p class="sub">' + p.subtitle + '</p><p class="body">' + (p.summary || p.blurb) + '</p></div>' +
      cover + '</a>';
  }

  list.innerHTML = groups.map(function (g) {
    return '<div class="cs-group"><h3 class="cs-group-name">' + g.name.toLowerCase() + '</h3>' +
      g.items.map(function (i) { return row(window.PROJECTS[i], i); }).join("") + '</div>';
  }).join("");
  list.querySelectorAll(".mini-record").forEach(function (el) { window.styleRecord(el, window.PROJECTS[+el.dataset.i]); });
  window.observeReveals();
})();
