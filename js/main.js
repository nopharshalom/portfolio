/* Shared on every page: the hand-drawn "wobble" filters, the line boil, nav state. */
(function () {
  // 1. Inject three slightly different roughness filters.
  var defs = [0, 1, 2].map(function (i) {
    return '<filter id="rough-' + i + '" x="-10%" y="-10%" width="120%" height="120%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="' + (i * 7 + 3) + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>';
  }).join("");
  var holder = document.createElement("div");
  holder.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + defs + "</defs></svg>";
  document.body.prepend(holder.firstChild);

  // 2. "Boil": cycle the filters so outlines feel hand-animated.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var k = 0;
    setInterval(function () {
      k = (k + 1) % 3;
      document.documentElement.style.setProperty("--rough", "url(#rough-" + k + ")");
    }, 240);
  }

  // 3. Highlight the current page in the nav.
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var target = a.getAttribute("href");
    if (target === here || ((here === "project.html" || /\/work\//.test(location.pathname)) && target === "case-studies.html")) a.classList.add("is-active");
  });

  // 4. Footer year.
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // 5. Fade things in as they scroll into view.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
  window.observeReveals = function () { document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { io.observe(el); }); };
  window.observeReveals();

  // 6. Lightbox: anything marked data-zoom expands on click (Esc, the X or the background closes it).
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "expanded image");
  lb.hidden = true;
  lb.innerHTML = '<button type="button" class="lb-close sketch" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-nav lb-prev sketch" aria-label="Previous">&larr;</button>' +
    '<div class="lb-frame"></div>' +
    '<button type="button" class="lb-nav lb-next sketch" aria-label="Next">&rarr;</button>';
  document.body.appendChild(lb);
  var frame = lb.querySelector(".lb-frame"), group = [], at = 0, opener = null;

  function srcOf(el) { return el.getAttribute("data-src") || el.getAttribute("src"); }
  function show(k) {
    at = (k + group.length) % group.length;
    var el = group[at], src = srcOf(el);
    frame.innerHTML = el.hasAttribute("data-video")
      ? '<video src="' + src + '" autoplay loop muted playsinline controls controlslist="nodownload" disablepictureinpicture></video>'
      : '<img src="' + src + '" alt="' + (el.getAttribute("aria-label") || el.getAttribute("alt") || "").replace(/^Expand: /, "").replace(/"/g, "&quot;") + '" draggable="false"><span class="lb-shield" aria-hidden="true"></span>';
    lb.classList.toggle("single", group.length < 2);
    // small originals (like the prototype thumbnails) are shown up to twice their size
    var im = frame.querySelector("img");
    if (im) im.onload = function () { if (im.naturalWidth < 700) im.style.width = Math.min(im.naturalWidth * 2, innerWidth * 0.8) + "px"; };
  }
  function open(el) {
    var g = el.getAttribute("data-group");
    group = g ? Array.prototype.slice.call(document.querySelectorAll('[data-zoom][data-group="' + g + '"]')) : [el];
    opener = el;
    show(group.indexOf(el));
    lb.hidden = false;
    document.documentElement.classList.add("lb-open");
    requestAnimationFrame(function () { lb.classList.add("on"); });
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.classList.remove("on");
    document.documentElement.classList.remove("lb-open");
    setTimeout(function () { lb.hidden = true; frame.innerHTML = ""; }, 200);
    if (opener) opener.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var z = e.target.closest("[data-zoom]");
    if (z && !lb.contains(z)) { e.preventDefault(); open(z); return; }
    if (lb.hidden) return;
    if (e.target.closest(".lb-close")) close();
    else if (e.target.closest(".lb-prev")) show(at - 1);
    else if (e.target.closest(".lb-next")) show(at + 1);
    else if (!e.target.closest(".lb-frame img, .lb-frame video, .lb-shield")) close(); // the background
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) {
      // images marked data-zoom (not buttons) open with Enter / Space too
      var z = e.target.closest && e.target.closest("img[data-zoom]");
      if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(z); }
      return;
    }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && group.length > 1) show(at - 1);
    else if (e.key === "ArrowRight" && group.length > 1) show(at + 1);
    else if (e.key === "Tab") { // keep focus inside the lightbox
      var f = Array.prototype.filter.call(lb.querySelectorAll("button, video"), function (b) { return b.offsetParent; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  window.makeZoomable = function () {
    document.querySelectorAll("img[data-zoom]").forEach(function (im) {
      im.setAttribute("tabindex", "0");
      im.setAttribute("role", "button");
      if (!im.getAttribute("aria-label")) im.setAttribute("aria-label", "Expand image");
    });
    document.querySelectorAll("img").forEach(function (im) { im.setAttribute("draggable", "false"); });
  };
  window.makeZoomable();

  // 7. Make saving images harder: no right-click menu, no dragging, no long-press menu (see the CSS too).
  // This only stops casual saving: screenshots and the browser's developer tools still work.
  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest("img, video, .paper, .lightbox, .proj-media, .zoom")) e.preventDefault();
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target.closest && e.target.closest("img, video")) e.preventDefault();
  });
})();

/* Drawings: your real drawings, sprinkled where they never sit on top of text, buttons or pictures. */
(function () {
  var DRAWINGS = window.DRAWINGS || [];
  var KEEP_CLEAR = ".np-card, img, video, iframe, .ph, .pill, .tag, .sticker, .mini-record, .cs-row, .more-card, .ticket, .step, .cut, .sleeve, svg";
  var targets = [
    [".stage-sticky", 9], [".page-head", 3], [".proj-hero", 3], [".section", 2],
    [".next-proj", 1], [".footer", 3]
  ];

  // Every element on the page that shows its own text, plus the things listed above (page coordinates).
  function pageRects() {
    var out = [], sx = scrollX, sy = scrollY;
    var push = function (r, pad) {
      if (r.width && r.height) out.push({ l: r.left + sx - pad, t: r.top + sy - pad, r: r.right + sx + pad, b: r.bottom + sy + pad });
    };
    document.body.querySelectorAll("*").forEach(function (el) {
      if (el.closest(".star-doodle") || el.closest(".stage-sticky") || el.closest(".nav")) return;
      var hasText = false;
      el.childNodes.forEach(function (n) { if (n.nodeType === 3 && n.textContent.trim()) hasText = true; });
      if (hasText) {
        var range = document.createRange(); range.selectNodeContents(el);
        Array.prototype.forEach.call(range.getClientRects(), function (r) { push(r, 12); });
      }
      if (el.matches(KEEP_CLEAR)) push(el.getBoundingClientRect(), el.matches(".pill, .tag") ? 14 : 10);
      if (el.matches(".reveal")) push(el.getBoundingClientRect(), 34); // slides in later
    });
    return out;
  }

  function avoidRects(box, all) {
    var base = box.getBoundingClientRect(), bx = base.left + scrollX, by = base.top + scrollY;
    var out = all.map(function (o) { return { l: o.l - bx, t: o.t - by, r: o.r - bx, b: o.b - by }; });
    if (box.matches(".stage-sticky") && window.stageAvoid) out = out.concat(window.stageAvoid());
    // keep the strip under the fixed menu bar clear at the top of a page
    var nav = document.querySelector(".nav");
    if (nav && box.matches(".stage-sticky, .page-head, .proj-hero")) out.push({ l: -1e4, t: -1e4, r: 1e4, b: nav.offsetHeight + 12 });
    return out;
  }

  function place() {
    document.querySelectorAll(".star-doodle").forEach(function (s) { s.remove(); });
    if (!DRAWINGS.length) return;
    // a different (but stable) shuffle on each page, so every page gets its own mix
    var seed = 7;
    location.pathname.split("").forEach(function (ch) { seed = (seed * 31 + ch.charCodeAt(0)) % 233280; });
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var deck = DRAWINGS.slice().sort(function () { return rnd() - 0.5; }), next = 0;
    var small = innerWidth < 640;
    var all = pageRects();
    targets.forEach(function (t) {
      document.querySelectorAll(t[0]).forEach(function (box) {
        var W = box.clientWidth, H = box.clientHeight;
        if (!W || !H) return;
        var blocked = avoidRects(box, all), placed = 0;
        for (var tries = 0; tries < t[1] * 120 && placed < t[1]; tries++) {
          var d = deck[next % deck.length];
          var tiny = Math.max(d.w, d.h) < 80;          // the little drawn stars stay little
          var stage = box.matches(".stage-sticky");
          var longest = tiny ? (small ? 18 + rnd() * 8 : 22 + rnd() * 12)
            : stage ? (small ? 60 + rnd() * 26 : 96 + rnd() * 60)
            : (small ? 46 + rnd() * 20 : 66 + rnd() * 44);
          var k = longest / Math.max(d.w, d.h), w = d.w * k, h = d.h * k;
          if (w > W - 8 || h > H - 8) continue;
          var x, y;
          if (stage) {
            // spread over the whole opening screen: each drawing aims for its own zone of a 3 x 3 grid
            var zone = (placed + Math.floor(tries / 25)) % 9, zx = zone % 3, zy = Math.floor(zone / 3);
            x = Math.min(W - w, (zx + rnd()) * W / 3 - w / 2);
            y = Math.min(H - h, (zy + rnd()) * H / 3 - h / 2);
            x = Math.max(0, x); y = Math.max(0, y);
          } else { x = rnd() * (W - w); y = rnd() * (H - h); }
          var g = longest * 0.08; // room for the gentle wobble
          var me = { l: x - g, t: y - g, r: x + w + g, b: y + h + g };
          var over = function (o) { return me.l < o.r && me.r > o.l && me.t < o.b && me.b > o.t; };
          if (blocked.some(function (o) { return !o.soft && over(o); })) continue;
          var fades = blocked.some(function (o) { return o.soft && over(o); });
          if (fades && tries < t[1] * 70) continue; // prefer spots that stay visible the whole time
          blocked.push({ l: x - 24, t: y - 24, r: x + w + 24, b: y + h + 24 }); // keep drawings apart
          var img = document.createElement("img");
          img.src = d.src; img.alt = ""; img.setAttribute("aria-hidden", "true"); img.decoding = "async";
          img.className = "star-doodle";
          if (fades) img.setAttribute("data-fade", "");
          img.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;--sr:" + Math.round(rnd() * 24 - 12) + "deg;animation-delay:" + (-rnd() * 4).toFixed(2) + "s;animation-duration:" + (4 + rnd() * 3).toFixed(2) + "s";
          box.appendChild(img);
          next++; placed++;
        }
      });
    });
    window.dispatchEvent(new Event("drawings:placed"));
  }

  var timer;
  window.addEventListener("load", function () { place(); setTimeout(place, 1500); });
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(place, 250); });
})();
