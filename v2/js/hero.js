/* Naughton Lab v2 — hero animation.
   Slender, tapered "arms" whose curvature is a traveling wave along the arc
   length (a cartoon of bend propagation in a muscular hydrostat), drawn over a
   field of random-walking particles (a nod to water diffusion in dMRI).
   Arms near the pointer bend toward it. Pauses when off-screen or hidden. */
(function () {
  "use strict";
  var canvas = document.querySelector("[data-hero-canvas]");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TAU = Math.PI * 2;

  var W = 0, H = 0, dpr = 1, arms = [], dots = [];
  var pointer = { x: 0, y: 0, on: 0, target: 0 };
  var running = false, visible = true, raf = 0, t0 = performance.now();

  /* deterministic PRNG so the composition is stable across reloads */
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function lerp(a, b, k) { return a + (b - a) * k; }

  var PALETTE = [
    [190, 32, 38],   // logo red
    [226, 87, 76],   // coral
    [163, 23, 42],   // deep crimson
    [214, 59, 59],
    [31, 143, 134]   // teal accent
  ];

  function build() {
    seed = 11;
    arms = [];
    var mobile = W < 760;
    var n = mobile ? 5 : 8;
    var x0 = mobile ? 0.04 : 0.52, x1 = 0.98;
    for (var i = 0; i < n; i++) {
      var f = n === 1 ? 0.5 : i / (n - 1);
      var col = PALETTE[i === (mobile ? 2 : 5) ? 4 : Math.floor(rnd() * 4)];
      arms.push({
        bx: W * lerp(x0, x1, f) + (rnd() - 0.5) * 40,
        by: H + 30,
        base: -Math.PI / 2 + (mobile ? (f - 0.5) * 0.7 : f * 0.45 - 0.05) + (rnd() - 0.5) * 0.2,
        len: H * lerp(0.62, 0.98, rnd()) * (mobile ? 0.75 : 1),
        w0: lerp(13, 22, rnd()) * (mobile ? 0.8 : 1),
        amp: lerp(0.9, 1.6, rnd()),
        k: lerp(0.7, 1.3, rnd()),
        freq: lerp(0.10, 0.20, rnd()),
        ph: rnd() * TAU,
        curl: (rnd() < 0.5 ? -1 : 1) * lerp(1.6, 3.0, rnd()),
        col: col,
        alpha: mobile ? 0.55 : lerp(0.72, 0.95, rnd()),
        bias: 0,
        segs: 64
      });
    }
    dots = [];
    var nd = Math.round(Math.min(160, (W * H) / 9000));
    for (var j = 0; j < nd; j++) {
      dots.push({ x: rnd() * W, y: rnd() * H, r: lerp(0.6, 1.8, rnd()), a: lerp(0.15, 0.5, rnd()) });
    }
  }

  function resize() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (!running) frame(performance.now());
  }

  function gauss() { return (rnd() + rnd() + rnd() - 1.5) * 1.15; }

  function drawDots(dt) {
    ctx.fillStyle = "#7fd8cf";
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      if (dt) {
        d.x += gauss() * 0.9; d.y += gauss() * 0.9 - 0.04;
        if (d.x < -5) d.x = W + 5; else if (d.x > W + 5) d.x = -5;
        if (d.y < -5) d.y = H + 5; else if (d.y > H + 5) d.y = -5;
      }
      ctx.globalAlpha = d.a;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawArm(a, t) {
    var n = a.segs, ds = a.len / n;
    /* steer toward pointer: bias added to every segment's curvature */
    var want = 0;
    if (pointer.on > 0.01) {
      var dx = pointer.x - a.bx, dy = pointer.y - a.by;
      var ang = Math.atan2(dy, dx);
      var diff = Math.atan2(Math.sin(ang - a.base), Math.cos(ang - a.base));
      var dist = Math.hypot(dx, dy);
      var reach = Math.max(0, 1 - dist / (a.len * 1.35));
      want = diff * 1.25 * reach * pointer.on;
    }
    a.bias += (want - a.bias) * 0.04;

    var x = a.bx, y = a.by;
    var th = a.base + 0.12 * Math.sin(t * 0.35 + a.ph);
    var xs = new Float32Array(n + 1), ys = new Float32Array(n + 1), ths = new Float32Array(n + 1);
    xs[0] = x; ys[0] = y; ths[0] = th;
    for (var j = 1; j <= n; j++) {
      var s = j / n;
      /* traveling wave whose amplitude grows toward the tip, plus a tip curl */
      var kappa = a.amp * Math.pow(s, 1.15) * Math.sin(TAU * (a.k * s - a.freq * t) + a.ph);
      kappa += a.curl * Math.pow(Math.max(0, s - 0.72) / 0.28, 2);
      th += (kappa * 2.2 + a.bias * 1.6 * (1 - s * 0.6)) / n;
      x += Math.cos(th) * ds; y += Math.sin(th) * ds;
      xs[j] = x; ys[j] = y; ths[j] = th;
    }

    /* tapered outline */
    var left = [], right = [];
    for (var i = 0; i <= n; i++) {
      var q = i / n;
      var w = a.w0 * Math.pow(1 - q, 0.85) + 0.8;
      var nx = -Math.sin(ths[i]), ny = Math.cos(ths[i]);
      left.push(xs[i] + nx * w, ys[i] + ny * w);
      right.push(xs[i] - nx * w, ys[i] - ny * w);
    }
    var c = a.col;
    var g = ctx.createLinearGradient(xs[0], ys[0], xs[n], ys[n]);
    g.addColorStop(0, "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (a.alpha * 0.55) + ")");
    g.addColorStop(0.35, "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.alpha + ")");
    g.addColorStop(1, "rgba(" + Math.min(255, c[0] + 50) + "," + Math.min(255, c[1] + 50) + "," + Math.min(255, c[2] + 40) + "," + (a.alpha * 0.9) + ")");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(left[0], left[1]);
    for (i = 2; i < left.length; i += 2) ctx.lineTo(left[i], left[i + 1]);
    for (i = right.length - 2; i >= 0; i -= 2) ctx.lineTo(right[i], right[i + 1]);
    ctx.closePath();
    ctx.fill();

    /* dorsal highlight */
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (i = 0; i <= n - 3; i++) {
      var hw = (a.w0 * Math.pow(1 - i / n, 0.85)) * 0.45;
      var hx = xs[i] - Math.sin(ths[i]) * hw, hy = ys[i] + Math.cos(ths[i]) * hw;
      if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
    }
    ctx.stroke();

    /* suckers along the oral side */
    for (i = 3; i < n - 2; i += 3) {
      var qq = i / n;
      var ww = a.w0 * Math.pow(1 - qq, 0.85) + 0.8;
      var sx = xs[i] + Math.sin(ths[i]) * ww * 0.62, sy = ys[i] - Math.cos(ths[i]) * ww * 0.62;
      var sr = Math.max(0.8, ww * 0.34);
      ctx.fillStyle = "rgba(255,214,206," + (a.alpha * 0.55) + ")";
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(80,10,20," + (a.alpha * 0.45) + ")";
      ctx.beginPath(); ctx.arc(sx, sy, sr * 0.45, 0, TAU); ctx.fill();
    }
  }

  function frame(now) {
    var t = (now - t0) / 1000;
    pointer.on += (pointer.target - pointer.on) * 0.05;
    ctx.clearRect(0, 0, W, H);
    drawDots(running);
    for (var i = 0; i < arms.length; i++) drawArm(arms[i], reduce ? 2.5 : t);
  }

  function loop(now) {
    if (!running) return;
    frame(now);
    raf = requestAnimationFrame(loop);
  }
  function start() {
    if (running || reduce || !visible || document.hidden) return;
    running = true; raf = requestAnimationFrame(loop);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  var host = canvas.parentElement;
  host.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.target = 1;
  });
  host.addEventListener("pointerleave", function () { pointer.target = 0; });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(canvas);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });

  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 120); });
  resize();
  start();
})();
