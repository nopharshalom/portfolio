/* Other Work page: one collage wall per section in js/other-data.js. Click a piece to expand it (lightbox in main.js). */
(function () {
  // section order; any section not named here follows, with the empty "new" slots last
  var ORDER = ["mockups", "prototypes", "animations", "digital", "pencil", "sketchbook", "misc", "new"];
  var src = window.OTHER_WORK || [];
  var rank = function (c) { var k = ORDER.indexOf(c.key); return k < 0 ? (c.key === "new" ? 999 : 500) : k; };
  var data = src.slice().sort(function (a, b) { return rank(a) - rank(b); });
  var rot = [-2, 1.5, -1, 2.5, -2.5, 1, -1.5, 2];
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };

  document.getElementById("ow-tabs").innerHTML = data.map(function (c) {
    return '<a class="pill sketch" href="#' + c.key + '">' + c.name + "</a>";
  }).join("");

  document.getElementById("ow-root").innerHTML = data.map(function (c) {
    var items = c.items.map(function (it, i) {
      var r = rot[i % rot.length];
      var ar = (it.w || 16) + "/" + (it.h || 9);
      var tape = i % 3 === 0 ? '<span class="tape" style="--tr:' + (i % 2 ? -5 : 5) + 'deg"></span>' : "";
      var media;
      if (it.placeholder) {
        media = '<div class="ph" style="aspect-ratio:' + ar + '"><span>new work goes here</span></div>';
      } else {
        var label = it.caption || c.name;
        var inner = it.video
          ? '<video src="' + it.src + '" muted loop autoplay playsinline preload="metadata" disablepictureinpicture controlslist="nodownload" style="aspect-ratio:' + ar + '"></video>'
          : '<img src="' + it.src + '" alt="' + esc(label) + '" loading="lazy" width="' + it.w + '" height="' + it.h + '" style="--ar:' + ar + '">';
        media = it.link
          // prototypes: the picture itself opens the live prototype
          ? '<a class="zoom is-link" href="' + esc(it.link) + '" target="_blank" rel="noopener" aria-label="Open prototype: ' + esc(label) + ' (new tab)">' + inner + '<span class="proto-badge">open prototype ↗</span></a>'
          : '<button type="button" class="zoom" data-zoom data-group="' + c.key + '" data-src="' + it.src + '"' +
            (it.video ? ' data-video' : "") + ' aria-label="Expand: ' + esc(label) + '">' + inner + "</button>";
      }
      var cap = "";
      if (it.caption) cap = "<figcaption><b>" + esc(it.caption) + "</b></figcaption>";
      return '<figure class="cut reveal' + (it.placeholder ? " is-empty" : "") + '" style="--r:' + r + 'deg">' + tape + '<div class="paper">' + media + "</div>" + cap + "</figure>";
    }).join("");
    return '<section class="section ow-section" id="' + c.key + '"><div class="wrap">' +
      '<h2 class="ow-title">' + c.name + ' <small>(' + c.items.length + ')</small></h2>' +
      (c.note ? '<p class="lede ow-note">' + c.note + '</p>' : '') +
      '<div class="wall">' + items + "</div></div></section>";
  }).join("");

  if (window.observeReveals) window.observeReveals();
  if (window.makeZoomable) window.makeZoomable();
})();
