/* "currently playing" box on the About page, wired to the earbuds in the cutout.

   Three ways to fill it, pick one:

   1. Pin a song: paste a Spotify track link or id into `track` below.
      e.g. track: "https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC"

   2. Live top song: GitHub Pages can't keep a Spotify secret, so put a tiny serverless
      function in between (Cloudflare Workers, Vercel or Netlify all have a free tier):
        - create an app at developer.spotify.com and get a refresh token with the
          `user-top-read` (and optionally `user-read-currently-playing`) scope
        - the function swaps the refresh token for an access token, calls
          /v1/me/player/currently-playing (falling back to /v1/me/top/tracks?limit=1&time_range=short_term)
          and returns JSON: { "track": "<spotify track id>", "playing": true|false }
        - put its URL in `endpoint`. The box checks it every few minutes.

   3. Leave both empty: the box shows a "connect spotify" placeholder. */
window.NOW_PLAYING = {
  track: "https://open.spotify.com/track/61Qhe2mHSLhUE04QeK4lkD",
  endpoint: "",
  refreshMinutes: 3
};

(function () {
  var cfg = window.NOW_PLAYING, box = document.getElementById("now-playing");
  if (!box) return;

  function trackId(t) {
    var m = String(t || "").match(/(?:track[/:])?([A-Za-z0-9]{22})/);
    return m ? m[1] : "";
  }
  var shown = "";
  function render(id, live) {
    if (id && id === shown) return;
    shown = id;
    var head = '<p class="np-label"><span class="np-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
      "currently playing" + "</p>";
    if (id) {
      box.innerHTML = head + '<iframe title="Spotify player" src="https://open.spotify.com/embed/track/' + id +
        '?utm_source=generator&theme=0" width="100%" height="152" frameborder="0" loading="lazy" ' +
        'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
    } else {
      box.innerHTML = '<p class="np-label"><span class="np-eq" aria-hidden="true"><i></i><i></i><i></i></span>currently playing</p>' +
        '<div class="np-empty"><span class="np-disc" aria-hidden="true"></span><div><strong>nothing on yet</strong>' +
        '<span class="muted">spotify connects here soon</span></div></div>';
    }
    window.dispatchEvent(new Event("resize")); // re-route the wire and the doodles
  }

  function poll() {
    fetch(cfg.endpoint, { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (d) { render(trackId(d.track || d.id || d.url) || trackId(cfg.track), !!d.playing); })
      .catch(function () { if (!shown) render(trackId(cfg.track), false); });
  }
  if (cfg.endpoint) { poll(); setInterval(poll, Math.max(1, cfg.refreshMinutes) * 60000); }
  else render(trackId(cfg.track), false);
})();

/* the earbud cord: from the hand holding the phone in the cutout, drooping over to the box */
(function () {
  var me = document.getElementById("me"), box = document.getElementById("now-playing"), svg = document.getElementById("me-wire");
  if (!me || !box || !svg) return;
  var HAND = { x: 0.545, y: 0.575 }; // where the cord meets the phone, as a fraction of the cutout
  function draw() {
    var host = svg.parentNode.getBoundingClientRect(), a = me.getBoundingClientRect(), b = box.getBoundingClientRect();
    svg.setAttribute("width", host.width); svg.setAttribute("height", host.height);
    var x1 = a.left - host.left + a.width * HAND.x, y1 = a.top - host.top + a.height * HAND.y;
    var right = b.left > a.left + a.width * 0.6;             // box beside the cutout, or under it on phones
    var x2 = right ? b.left - host.left : b.left - host.left + b.width * 0.5;
    var y2 = right ? b.top - host.top + b.height * 0.55 : b.top - host.top;
    var sag = Math.max(60, Math.abs(x2 - x1) * 0.45);
    var d = "M" + x1 + " " + y1 + " C" + (x1 + 10) + " " + (y1 + sag) + ", " + (x2 - (right ? 70 : 0)) + " " + (y2 + (right ? sag * 0.8 : -sag)) + ", " + x2 + " " + y2;
    svg.querySelector("path").setAttribute("d", d);
    var jack = svg.querySelector("rect");   // the plug going into the box
    jack.setAttribute("width", right ? 11 : 5); jack.setAttribute("height", right ? 5 : 11);
    jack.setAttribute("x", right ? x2 - 10 : x2 - 2.5); jack.setAttribute("y", right ? y2 - 2.5 : y2 - 10);
    jack.setAttribute("rx", 2);
  }
  if (me.complete) draw(); else me.addEventListener("load", draw);
  window.addEventListener("resize", draw);
  window.addEventListener("load", draw);
  setTimeout(draw, 900); // after the reveal animation settles
})();
