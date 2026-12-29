/* coin.elyga.lt pradžia: schemos plokštės takeliai, kuriais nuo monetos bėga impulsai,
   ir moneta, kuri pasisuka paskui pelę bei apsiverčia spustelėjus. */
(function () {
  'use strict';

  var canvas = document.getElementById('circuits');
  var stage = document.getElementById('coin-stage');
  var coin = document.getElementById('coin');
  if (!canvas || !stage || !coin || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layer = document.createElement('canvas'); // nejudanti dalis: takeliai
  var lctx = layer.getContext('2d');
  var W = 0, H = 0, dpr = 1, cx = 0, cy = 0, unit = 24;
  var traces = [], motes = [];

  /* Pastovus atsitiktinių skaičių generatorius: piešinys kaskart toks pat. */
  var seed = 20181025;
  function rnd() {
    seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /* Plokštės taškas (x, z) -> ekrano taškas. Plokštė pasukta ir paguldyta, kaip nuotraukoje. */
  var COS = Math.cos(-0.6), SIN = Math.sin(-0.6);
  function project(x, z) {
    var xr = x * COS - z * SIN, zr = x * SIN + z * COS;
    var d = 1 / (1 - zr * 0.018);
    return { x: cx + xr * unit * d, y: cy + zr * unit * 0.46 * d, d: d };
  }

  var DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

  function build() {
    seed = 20181025;
    traces = [];
    var i, k;
    // Takeliai, išeinantys iš po monetos
    for (i = 0; i < 64; i++) {
      var dir = Math.floor(rnd() * 8);
      var a = rnd() * Math.PI * 2, r = 4.6 + rnd() * 1.6;
      var x = Math.round(Math.cos(a) * r * 2) / 2, z = Math.round(Math.sin(a) * r * 2) / 2;
      // pradinė kryptis: tolyn nuo centro
      dir = Math.round(Math.atan2(z, x) / (Math.PI / 4));
      dir = (dir + 8) % 8;
      var pts = [[x, z]], segs = 2 + Math.floor(rnd() * 3);
      for (k = 0; k < segs; k++) {
        var len = 2 + Math.floor(rnd() * 9);
        x += DIRS[dir][0] * len;
        z += DIRS[dir][1] * len;
        pts.push([x, z]);
        dir = (dir + (rnd() < 0.5 ? 1 : 7)) % 8;
      }
      traces.push({ pts: pts, pad: rnd() < 0.8, speed: 0.1 + rnd() * 0.22, phase: rnd(), dotted: rnd() < 0.22 });
    }
    // Plačios punktyrinės „magistralės“ per visą plokštę
    for (i = -3; i <= 3; i++) {
      traces.push({ pts: [[-60, i * 0.55], [-6.5, i * 0.55]], dotted: true, bus: true, speed: 0.05 + rnd() * 0.05, phase: rnd() });
      traces.push({ pts: [[6.5, i * 0.55], [60, i * 0.55]], dotted: true, bus: true, speed: 0.05 + rnd() * 0.05, phase: rnd() });
      traces.push({ pts: [[i * 0.55, -60], [i * 0.55, -6.5]], dotted: true, bus: true, speed: 0.05 + rnd() * 0.05, phase: rnd() });
      traces.push({ pts: [[i * 0.55, 6.5], [i * 0.55, 60]], dotted: true, bus: true, speed: 0.05 + rnd() * 0.05, phase: rnd() });
    }
    traces.forEach(function (t) {
      t.len = [];
      t.total = 0;
      for (var j = 1; j < t.pts.length; j++) {
        var l = Math.hypot(t.pts[j][0] - t.pts[j - 1][0], t.pts[j][1] - t.pts[j - 1][1]);
        t.len.push(l);
        t.total += l;
      }
    });
    // Maži „kubeliai“, plūduriuojantys virš plokštės
    motes = [];
    for (i = 0; i < 26; i++) {
      motes.push({ x: (rnd() - 0.5) * 70, z: (rnd() - 0.5) * 70, h: 1 + rnd() * 7, s: 2 + rnd() * 5, p: rnd() * 6.28, v: 0.3 + rnd() * 0.6 });
    }
  }

  function pointAt(t, dist) {
    for (var j = 0; j < t.len.length; j++) {
      if (dist <= t.len[j]) {
        var f = dist / t.len[j], a = t.pts[j], b = t.pts[j + 1];
        return project(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      }
      dist -= t.len[j];
    }
    var e = t.pts[t.pts.length - 1];
    return project(e[0], e[1]);
  }

  function drawStatic() {
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.clearRect(0, 0, W, H);
    lctx.lineJoin = 'round';
    lctx.lineCap = 'round';
    traces.forEach(function (t) {
      var first = project(t.pts[0][0], t.pts[0][1]);
      var fade = t.bus ? 0.5 : 0.85;
      lctx.beginPath();
      lctx.moveTo(first.x, first.y);
      for (var j = 1; j < t.pts.length; j++) {
        var p = project(t.pts[j][0], t.pts[j][1]);
        lctx.lineTo(p.x, p.y);
      }
      lctx.setLineDash(t.dotted ? [1.5, 7] : []);
      lctx.strokeStyle = 'rgba(79, 227, 214, ' + (0.16 * fade) + ')';
      lctx.lineWidth = t.dotted ? 3.2 : 5;
      lctx.stroke();
      lctx.strokeStyle = 'rgba(150, 245, 238, ' + (0.6 * fade) + ')';
      lctx.lineWidth = t.dotted ? 2 : 1.1;
      lctx.stroke();
      lctx.setLineDash([]);
      if (t.pad) {
        var e = t.pts[t.pts.length - 1], q = project(e[0], e[1]);
        lctx.beginPath();
        lctx.ellipse(q.x, q.y, 4 * q.d, 2.2 * q.d, 0, 0, 6.2832);
        lctx.fillStyle = 'rgba(5, 12, 30, 0.9)';
        lctx.fill();
        lctx.strokeStyle = 'rgba(150, 245, 238, 0.8)';
        lctx.lineWidth = 1.2;
        lctx.stroke();
      }
    });
    // Tolstant nuo monetos takeliai išblunka
    var g = lctx.createRadialGradient(cx, cy, unit * 5, cx, cy, Math.max(W, H) * 0.85);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.55)');
    g.addColorStop(1, 'rgba(0,0,0,0.08)');
    lctx.globalCompositeOperation = 'destination-in';
    lctx.fillStyle = g;
    lctx.fillRect(0, 0, W, H);
    lctx.globalCompositeOperation = 'source-over';
  }

  function frame(now) {
    var time = now / 1000;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layer, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    traces.forEach(function (t) {
      var pos = ((time * t.speed + t.phase) % 1) * (t.total + 6);
      if (pos > t.total) return;
      var p = pointAt(t, pos), r = (t.bus ? 5 : 9) * p.d;
      var edge = Math.min(1, pos / 2, (t.total - pos) / 2);
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, 'rgba(220, 255, 250, ' + (0.95 * edge) + ')');
      g.addColorStop(0.3, 'rgba(79, 227, 214, ' + (0.55 * edge) + ')');
      g.addColorStop(1, 'rgba(79, 227, 214, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
    });
    motes.forEach(function (m) {
      var p = project(m.x, m.z);
      var y = p.y - (m.h + Math.sin(time * m.v + m.p) * 0.8) * unit * 0.5 * p.d;
      var s = m.s * p.d;
      ctx.fillStyle = 'rgba(90, 170, 255, 0.22)';
      ctx.fillRect(p.x - s, y - s, s * 2, s * 2);
      ctx.fillStyle = 'rgba(160, 230, 255, 0.5)';
      ctx.fillRect(p.x - s * 0.45, y - s * 0.45, s * 0.9, s * 0.9);
    });
    ctx.globalCompositeOperation = 'source-over';
  }

  function resize() {
    var box = canvas.getBoundingClientRect();
    var c = stage.getBoundingClientRect();
    W = Math.round(box.width);
    H = Math.round(box.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = layer.width = Math.round(W * dpr);
    canvas.height = layer.height = Math.round(H * dpr);
    cx = c.left - box.left + c.width / 2;
    cy = c.top - box.top + c.height * 0.56;
    unit = Math.max(15, Math.min(27, W / 46));
    drawStatic();
    frame(performance.now());
  }

  var raf = 0, visible = true;
  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    frame(now);
    raf = requestAnimationFrame(loop);
  }
  function wake() { if (!still && !raf) raf = requestAnimationFrame(loop); }

  build();
  resize();
  var pending = 0;
  window.addEventListener('resize', function () {
    clearTimeout(pending);
    pending = setTimeout(resize, 120);
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      wake();
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', wake);
  wake();

  /* Moneta: pasvirimas paskui pelę ir apvertimas spustelėjus. */
  var caption = document.getElementById('coin-caption');
  var LINES = document.documentElement.lang === 'en' ? [
    'Rate after the toss: 0 €. Rock solid.',
    'Heads or tails? Both are worth exactly the same.',
    'Congratulations: the only operation here that needs no mining.',
    'Again? Go on, this one uses no electricity.',
    'Still 0 €. We told you it was stable.'
  ] : [
    'Kursas po metimo: 0 €. Stabilu.',
    'Herbas ar skaičius? Abu verti lygiai tiek pat.',
    'Sveikiname: tai vienintelė operacija, kuriai nereikia kasti.',
    'Dar kartą? Drąsiai, elektros tam nereikia.',
    'Vis dar 0 €. Sakėme, kad stabilu.'
  ];
  var flips = 0;
  coin.addEventListener('click', function () {
    if (caption) caption.textContent = LINES[flips % LINES.length];
    flips++;
    coin.classList.add('is-flipping');
    coin.style.setProperty('--flip', flips * 180 + 'deg');
    setTimeout(function () { coin.classList.remove('is-flipping'); }, 950);
  });
  if (!still && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    var hero = stage.closest('.hero') || stage;
    hero.addEventListener('pointermove', function (ev) {
      var r = stage.getBoundingClientRect();
      var dx = (ev.clientX - (r.left + r.width / 2)) / window.innerWidth;
      var dy = (ev.clientY - (r.top + r.height / 2)) / window.innerHeight;
      coin.classList.add('is-tracking');
      coin.style.setProperty('--ty', (dx * 26).toFixed(2) + 'deg');
      coin.style.setProperty('--tx', (-dy * 18).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', function () {
      coin.classList.remove('is-tracking');
      coin.style.setProperty('--ty', '0deg');
      coin.style.setProperty('--tx', '0deg');
    });
  }
})();
