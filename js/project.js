/* Case study page: fills in from ?p=slug using js/projects.js (the list) and js/work-data.js (the write-up). */
(function () {
  var all = window.PROJECTS;
  var slug = window.PROJECT_SLUG || new URLSearchParams(location.search).get("p");
  var i = Math.max(0, all.findIndex(function (p) { return p.slug === slug; }));
  var p = all[i];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  // escaped text with **bold** for statistics and key points
  var rich = function (t) { return esc(t).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"); };

  document.title = p.title + " · Nophar Shalom";
  $("p-title").textContent = p.fullTitle || p.title;
  if ((p.fullTitle || p.title).length > 22) $("p-title").classList.add("long");
  $("p-sub").textContent = p.summary || p.subtitle;
  var rec = $("p-record");
  rec.innerHTML = window.recordMarkup(p, { photo: true });
  window.styleRecord(rec, p);

  var cover = $("p-cover");
  cover.style.setProperty("--r", "-.6deg");
  cover.innerHTML = '<span class="tape"></span><div class="paper">' +
    (p.cover ? '<img src="' + p.cover + '" alt="' + esc(p.title) + '" data-zoom>' : '<div class="ph" style="min-height:clamp(260px,40vw,560px)"><span>hero image or video</span></div>') + "</div>";

  // ---- write-up -> sections (a heading on the left, its content on the right)
  function linkLabel(href, text, label) {
    if (label) return label;
    if (/github\.com/.test(href)) return "see it on GitHub";
    if (/figma\.com/.test(href)) return "try the prototype";
    if (/drive\.google\.com/.test(href)) return "watch the demo";
    if (/youtu/.test(href)) return "watch on YouTube";
    if (/vrchat\.com/.test(href)) return "visit the world in VRChat";
    if (/github\.io/.test(href)) return "try the app";
    text = (text || "").replace(/[,.\s]+$/, "");
    return text.length > 3 ? text : "open link";
  }
  function youtubeId(href) {
    var m = href.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    return m && m[1];
  }
  function block(b) {
    switch (b.t) {
      case "p": return '<p class="body">' + rich(b.text).replace(/\n/g, "<br>") + "</p>";
      case "list": return '<ul class="proj-list">' + b.items.map(function (t) { return "<li>" + rich(t) + "</li>"; }).join("") + "</ul>";
      case "img": return '<figure class="proj-media"><img src="' + b.src + '" alt="" loading="lazy" data-zoom' + (b.w ? ' width="' + b.w + '" height="' + b.h + '"' : "") + "></figure>";
      case "gallery": return '<div class="proj-gallery" style="--n:' + Math.min(b.items.length, 3) + '">' + b.items.map(block).join("") + "</div>";
      case "video": return '<figure class="proj-media"><video src="' + b.src + '" controls playsinline preload="metadata" controlslist="nodownload" disablepictureinpicture></video></figure>';
      case "embed": return '<div class="proj-embed"><iframe src="' + b.src + '" loading="lazy" allowfullscreen></iframe></div>';
      case "link":
        var yt = youtubeId(b.href);
        if (yt) return '<div class="proj-embed"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '" title="video" loading="lazy" allow="encrypted-media; fullscreen" allowfullscreen></iframe></div>';
        return '<p><a class="pill sketch solid" href="' + b.href + '" target="_blank" rel="noopener">' + esc(linkLabel(b.href, b.text, b.label)) + " ↗</a></p>";
      case "h3": return "<h3>" + esc(b.text) + "</h3>";
      case "note": return '<p class="proj-note sketch">' + rich(b.text) + "</p>";
    }
    return "";
  }

  var blocks = (window.CASE_CONTENT || {})[p.slug];
  var sections = [];
  if (blocks && blocks.length) {
    var cur = { title: "overview", items: [] };
    blocks.forEach(function (b) {
      if (b.t === "h") {
        // a heading straight after another heading becomes a sub-heading
        if (!cur.items.length && sections.length + 1 > 0 && cur.title !== "overview") cur.items.push({ t: "h3", text: b.text });
        else { sections.push(cur); cur = { title: b.text, items: [] }; }
      } else cur.items.push(b);
    });
    sections.push(cur);
    sections = sections.filter(function (s) { return s.items.length; });
    if (!sections.length || sections[0].title !== "overview") sections.unshift({ title: "overview", items: [{ t: "p", text: p.blurb }] });
  } else {
    // empty slot: an outline to fill in
    var hint = function (t) { return { t: "hint", text: t }; };
    sections = [
      { title: "overview", items: [hint("What is it, who is it for, and what was your role? Two or three sentences.")] },
      { title: "the problem", items: [hint("What was broken, missing or interesting?")] },
      { title: "research", items: [hint("Interviews, observations, competitive analysis: what did you learn?"), { t: "ph2" }] },
      { title: "process", items: [hint("How the idea took shape, from first sketches to working prototype."), { t: "ph2" }] },
      { title: "final design", items: [{ t: "ph1" }] },
      { title: "outcome & reflection", items: [hint("Results, feedback, and what you'd do next.")] }
    ];
  }
  var extra = function (b) {
    if (b.t === "hint") return '<p class="body hint">' + b.text + "</p>";
    if (b.t === "ph1") return '<div class="ph sketch" style="min-height:clamp(240px,36vw,480px)"><span>final screens / demo video</span></div>';
    if (b.t === "ph2") return '<div class="two-up"><div class="ph sketch"><span>image</span></div><div class="ph sketch"><span>image</span></div></div>';
    return block(b);
  };
  $("p-body").innerHTML = sections.map(function (s, n) {
    return '<section class="proj-section reveal"><h2><small>' + String(n + 1).padStart(2, "0") + "</small>" + esc(s.title) + "</h2>" +
      '<div class="proj-content">' + s.items.map(extra).join("") + "</div></section>";
  }).join("");
  if (window.observeReveals) window.observeReveals();
  if (window.makeZoomable) window.makeZoomable();
  // videos and the cover only know their height once loaded: re-place the doodles then
  var t;
  var settle = function () { clearTimeout(t); t = setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 300); };
  document.querySelectorAll("#p-body video, #p-cover img").forEach(function (m) {
    m.addEventListener(m.tagName === "VIDEO" ? "loadedmetadata" : "load", settle);
  });

  // next real case study
  var next = all[(i + 1) % all.length];
  for (var k = 1; k < all.length && next.placeholder; k++) next = all[(i + 1 + k) % all.length];
  $("p-next").href = "work/" + next.slug + ".html";
  $("p-next-title").textContent = next.title;
})();
