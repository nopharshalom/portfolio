/* Home page: records rise out of the crate and spread into the featured projects as you scroll. */
(function () {
  var projects = window.PROJECTS.filter(function (p) { return p.featured; }).slice(0, 6);
  var n = projects.length;
  var count = document.querySelector(".work-heading h2 span");
  if (count) count.textContent = "(" + n + ")";
  var stage = document.querySelector(".stage");
  var sticky = document.querySelector(".stage-sticky");
  var title = document.querySelector(".hero-title");
  var heading = document.querySelector(".work-heading");
  var cta = document.querySelector(".work-cta");
  var hint = document.querySelector(".scroll-hint");
  var floor = document.querySelector(".floor");
  var back = document.querySelector(".crate-back");
  var front = document.querySelector(".crate-front");

  // Build the records.
  var records = projects.map(function (p, k) {
    var a = document.createElement("a");
    a.className = "record";
    a.href = "work/" + p.slug + ".html";
    a.setAttribute("aria-label", p.title + ": " + p.subtitle);
    window.styleRecord(a, p);
    a.innerHTML = window.recordMarkup(p, { caption: true, photo: true });
    a.style.setProperty("--wrap-x", (12 + k * 19) % 90 + "%"); // each wrap crinkles differently
    a.style.setProperty("--wrap-y", (70 - k * 23 + 90) % 90 + "%");
    sticky.insertBefore(a, front);
    return a;
  });

  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var L = {};
  function layout() {
    var vw = sticky.clientWidth, vh = sticky.clientHeight, mobile = vw < 760;
    var W = mobile ? Math.min(vw * 0.7, 330) : Math.min(Math.max(vw * 0.26, 300), 440);
    var H = W * 0.6, k = W / 400, S = W * 0.57;
    var cx = vw / 2;
    var crateBottom = vh * (mobile ? 0.86 : 0.9);
    var crateTop = crateBottom - H, crateLeft = cx - W / 2;

    // Where each record ends up.
    var finals = [], FS;
    if (!mobile) {
      FS = Math.min(S * 1.05, (vw * 0.88) / (n + (n - 1) * 0.3));
      var gap = FS * 0.3, total = n * FS + (n - 1) * gap, x0 = cx - total / 2 + FS / 2;
      var rot = [-5, 3, -2, 4, -3], jy = [0, -20, 12, -14, 6];
      for (var i = 0; i < n; i++) finals.push({ x: x0 + i * (FS + gap), y: vh * 0.56 + jy[i % 5], r: rot[i % 5] });
    } else {
      // Fit the rows between the heading and the button: each row is the sleeve, the disc
      // peeking out above it (~.42 of a sleeve) and the caption below it.
      var headB = heading.offsetTop + heading.offsetHeight + 12, ctaT = vh - cta.offsetHeight - vh * 0.06 - 12;
      var rows = Math.ceil(n / 2), CAP = 30, PEEK = 0.42, avail = ctaT - headB;
      FS = Math.min(vw * 0.36, 170, (avail - rows * CAP) / (rows * (1 + PEEK)));
      var pitch = FS * (1 + PEEK) + CAP, used = rows * pitch;
      var r0 = headB + (avail - used) / 2 + FS * PEEK + FS / 2;
      var c0 = vw * 0.28, c1 = vw * 0.72;
      var tilt = [-3, 2, 2, -2, -2, 3];
      for (var j = 0; j < n; j++) {
        // two columns; an odd last record sits in the middle
        var col = (j === n - 1 && n % 2) ? cx : (j % 2 ? c1 : c0);
        finals.push({ x: col, y: r0 + Math.floor(j / 2) * pitch, r: tilt[j % 6] });
      }
    }

    // start: standing in the crate. up: pulled straight up until the bottom edge clears the crate's back wall.
    // lift: then moved out to the side in a little fan.
    var starts = [], ups = [], lifts = [];
    var clearY = crateTop + 22 * k - S / 2 - 10;   // sleeve centre when its bottom edge is just above the crate
    for (var m = 0; m < n; m++) {
      var off = m - (n - 1) / 2;
      starts.push({ x: cx + off * 12 * k, y: crateTop + 234 * k - S / 2 - (n - 1 - m) * 6 * k, r: off * 1.2 });
      ups.push({ x: starts[m].x, y: clearY - (n - 1 - m) * 4 * k, r: off * 1.2 });
      lifts.push({ x: cx + off * S * (mobile ? 0.34 : 0.45), y: clearY - 14 * k - (2 - Math.abs(off)) * 8 * k, r: off * 7 });
    }

    sticky.style.setProperty("--S", S + "px");
    [back, front].forEach(function (el) { el.style.width = W + "px"; el.style.height = H + "px"; });
    floor.style.top = (crateBottom - 6) + "px";

    // Centre the name in the open space between the menu bar and the top of the records.
    var navH = document.querySelector(".nav").offsetHeight;
    var spaceTop = navH, spaceBottom = crateTop - S * 0.1;
    title.style.top = Math.max(navH + 8, (spaceTop + spaceBottom) / 2 - title.offsetHeight / 2) + "px";

    L = { vw: vw, vh: vh, W: W, H: H, S: S, FS: FS, crateTop: crateTop, crateLeft: crateLeft, crateBottom: crateBottom,

          clearY: clearY, starts: starts, ups: ups, lifts: lifts, finals: finals };
  }

  function update() {
    var rect = stage.getBoundingClientRect();
    var p = clamp(-rect.top / (rect.height - L.vh));

    // Title + hint leave first.
    var tt = easeOut(clamp(p / 0.16));
    title.style.opacity = 1 - tt;
    title.style.transform = "translateY(" + (-tt * 70) + "px)";
    hint.style.opacity = clamp(1 - p * 14);

    // Crate drops away once the records are out.
    var tc = ease(clamp((p - 0.42) / 0.16));
    var drop = tc * (L.vh - L.crateTop + 60);
    var crateT = "translate3d(" + L.crateLeft + "px," + (L.crateTop + drop) + "px,0) rotate(" + (tc * 4) + "deg)";
    back.style.transform = crateT; front.style.transform = crateT;
    back.style.opacity = front.style.opacity = 1 - clamp((tc - 0.6) / 0.4);
    back.style.visibility = front.style.visibility = tc >= 1 ? "hidden" : "visible";
    floor.style.opacity = 1 - tc;

    // Records.
    records.forEach(function (el, i) {
      var s = L.starts[i], u = L.ups[i], l = L.lifts[i], f = L.finals[i];
      var order = n - 1 - i; // front record comes out first
      var start = 0.05 + order * 0.04;
      var rise = ease(clamp((p - start) / 0.11));          // 1. straight up, staying between the crate walls
      var out = ease(clamp((p - start - 0.1) / 0.12));      // 2. once clear of the crate, out to the side
      var t2 = ease(clamp((p - 0.43 - i * 0.025) / 0.2));   // 3. into the row of featured work
      var t3 = easeOut(clamp((p - 0.64 - i * 0.025) / 0.14));
      var x = lerp(lerp(lerp(s.x, u.x, rise), l.x, out), f.x, t2);
      var y = lerp(lerp(lerp(s.y, u.y, rise), l.y, out), f.y, t2);
      var r = lerp(lerp(lerp(s.r, u.r, rise), l.r, out), f.r, t2);
      var sc = lerp(1, L.FS / L.S, t2);
      el.style.transform = "translate3d(" + (x - L.S / 2) + "px," + (y - L.S / 2) + "px,0) rotate(" + r + "deg) scale(" + sc + ")";
      el.style.setProperty("--pull", t3.toFixed(3));
      el.style.setProperty("--cap", clamp((t3 - 0.3) / 0.7).toFixed(3));
      el.style.zIndex = rise >= 1 ? 5 : 2;   // behind the crate's front panel until fully out
      el.classList.toggle("is-live", t3 > 0.6);
      el.tabIndex = t3 > 0.6 ? 0 : -1;
    });

    // Drawings sitting where the records will land fade out as the records spread.
    var tf = clamp((p - 0.4) / 0.14);
    sticky.querySelectorAll(".star-doodle[data-fade]").forEach(function (img) {
      img.style.opacity = 1 - tf; img.style.visibility = tf >= 1 ? "hidden" : "visible";
    });

    // Heading + call to action arrive at the end.
    var th = easeOut(clamp((p - 0.62) / 0.14));
    heading.style.opacity = th;
    heading.style.transform = "translateY(" + ((1 - th) * 20) + "px)";
    var tcta = clamp((p - 0.82) / 0.1);
    cta.style.opacity = tcta;
    cta.classList.toggle("on", tcta > 0.5);
  }

  // Areas the stars must keep clear of (in the sticky frame's coordinates).
  window.stageAvoid = function () {
    var out = [];
    var box = function (l, t, w, h, pad) { out.push({ l: l - pad, t: t - pad, r: l + w + pad, b: t + h + pad }); };
    [title.querySelector("h1"), title.querySelector(".role"), heading, cta, hint].forEach(function (el) {
      var l = 0, t = 0, n = el;
      while (n && n !== sticky) { l += n.offsetLeft; t += n.offsetTop; n = n.offsetParent; }
      var w = el.offsetWidth, h = el.offsetHeight;
      if (el === heading || el === cta) { w = Math.max(el.firstElementChild.offsetWidth, el === heading ? Math.min(340, L.vw * 0.6) : 0); l = (L.vw - w) / 2; }
      box(l, t, w, h, 14);
    });
    var outTop = Math.min.apply(null, L.lifts.map(function (q) { return q.y; })) - L.S * 0.62;
    box(L.crateLeft - L.S * 0.25, outTop, L.W + L.S * 0.5, L.crateTop + L.H - outTop, 14);
    box(-20, L.crateBottom - 10, L.vw + 40, 20, 12); // the floor line
    L.finals.forEach(function (f) {
      var half = L.FS / 2;
      box(f.x - half * 1.3, f.y - half - L.FS * 0.45, half * 2.6, L.FS * 1.45 + 58, 12);
      out[out.length - 1].soft = true; // a drawing may sit here at the start, but fades as the records land
    });
    return out;
  };

  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { layout(); update(); });
  layout(); update();
  window.addEventListener("drawings:placed", update);
})();
