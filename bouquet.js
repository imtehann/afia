// Page 1: a bouquet that grows stem by stem, then blooms. Quotes fade in below it.
(() => {
  const cv = document.getElementById("bouquet");
  const ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeBack = (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const rng = (a) => () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const ROSE = [[348, 78, 56], [350, 85, 66], [345, 70, 74], [352, 72, 46], [338, 80, 70]];
  const TULIP = [[336, 90, 70], [345, 85, 78], [330, 80, 62]];

  let w = 0, h = 0, W = 0, ax = 0, ay = 0;
  let heads = [], fillers = [], leaves = [];
  const t0 = performance.now();

  /* ---------- layout ---------- */
  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.clientWidth;
    h = cv.clientHeight;
    if (!w || !h) return;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    W = Math.min(w * 0.97, h * 0.74);
    ax = w / 2;
    ay = h - Math.max(8, h * 0.02);
    const r = rng(11);
    const cx = ax, cy = ay - W * 0.76;
    const base = { x: ax, y: ay - W * 0.38 };

    const spec = [{ ring: 0, ang: 0, dist: 0, size: 0.155, type: "rose" }];
    const t1 = ["rose", "tulip", "rose", "daisy", "rose"];
    for (let i = 0; i < 5; i++) spec.push({ ring: 1, ang: ((-90 + i * 72 + 12) * Math.PI) / 180, dist: 0.2, size: 0.122, type: t1[i] });
    const t2 = ["daisy", "rose", "tulip", "rose", "daisy", "rose", "tulip", "daisy"];
    for (let i = 0; i < 8; i++) spec.push({ ring: 2, ang: ((-198 + (i * 222) / 7) * Math.PI) / 180, dist: 0.355, size: 0.098, type: t2[i] });

    heads = spec.map((s, i) => {
      const hx = cx + Math.cos(s.ang) * s.dist * W;
      const hy = cy + Math.sin(s.ang) * s.dist * W * 0.95;
      const pal = s.type === "tulip" ? TULIP : ROSE;
      return {
        ...s, hx, hy, base,
        r: s.size * W,
        col: pal[Math.floor(r() * pal.length)],
        rot: r() * TAU,
        phase: r() * TAU,
        delay: 0.25 + i * 0.11,
        cp: { x: base.x + (hx - base.x) * 0.3 + (r() - 0.5) * W * 0.07, y: base.y + (hy - base.y) * 0.62 },
      };
    });

    leaves = [];
    heads.filter((hd) => hd.ring === 2).forEach((hd, i) => {
      const side = i % 2 ? 1 : -1;
      const p = stemPt(hd, 0.55, { x: 0, y: 0 });
      const q = stemPt(hd, 0.6, { x: 0, y: 0 });
      const ang = Math.atan2(q.y - p.y, q.x - p.x) + side * 0.85;
      leaves.push({ x: p.x, y: p.y, ang, len: W * 0.17, delay: hd.delay + 0.55 });
    });

    fillers = Array.from({ length: 26 }, () => {
      const a = ((-205 + r() * 230) * Math.PI) / 180;
      const d = 0.27 + r() * 0.24;
      const tip = { x: cx + Math.cos(a) * d * W, y: cy + Math.sin(a) * d * W * 0.95 };
      return {
        tip, base,
        cp: { x: base.x + (tip.x - base.x) * 0.3, y: base.y + (tip.y - base.y) * 0.6 },
        delay: 0.4 + r() * 1.6,
        dots: Array.from({ length: 6 }, () => ({ dx: (r() - 0.5) * W * 0.05, dy: (r() - 0.5) * W * 0.05, s: W * (0.006 + r() * 0.006) })),
      };
    });
  }

  /* ---------- geometry helpers ---------- */
  function quad(B, C, H, t) {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x: a * B.x + b * C.x + c * H.x, y: a * B.y + b * C.y + c * H.y };
  }
  function stemPt(hd, t, sway) {
    return quad(hd.base, hd.cp, { x: hd.hx + sway.x, y: hd.hy + sway.y }, t);
  }
  function strokeStem(B, C, H, p, color, width) {
    ctx.beginPath();
    ctx.moveTo(B.x, B.y);
    const n = 18;
    for (let i = 1; i <= n; i++) { const q = quad(B, C, H, (p * i) / n); ctx.lineTo(q.x, q.y); }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  /* ---------- flower drawing (origin = flower centre) ---------- */
  function petalPath(len, pw) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-pw * 0.95, -len * 0.12, -pw * 0.8, -len * 0.98, 0, -len);
    ctx.bezierCurveTo(pw * 0.8, -len * 0.98, pw * 0.95, -len * 0.12, 0, 0);
    ctx.closePath();
  }

  function drawRose(r, col, rot) {
    const [hh, ss, ll] = col;
    const layers = 5;
    for (let L = 0; L < layers; L++) {
      const f = 1 - L / layers;
      const len = r * (0.55 + 0.45 * f);
      const n = L < 2 ? 6 : 5;
      const light = ll - L * 5;
      for (let i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate(rot + L * 0.7 + (i * TAU) / n);
        ctx.translate(0, -r * 0.03 * L);
        petalPath(len, len * 0.62);
        ctx.fillStyle = `hsl(${hh},${ss}%,${light}%)`;
        ctx.fill();
        ctx.strokeStyle = `hsla(${hh},${ss}%,${light - 20}%,0.55)`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.strokeStyle = `hsla(${hh},${ss}%,${ll - 30}%,0.8)`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let a = 0; a < TAU * 2.2; a += 0.2) {
      const rr = r * 0.03 + a * r * 0.018;
      const x = Math.cos(a + rot) * rr, y = Math.sin(a + rot) * rr;
      a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }

  function drawDaisy(r, rot) {
    const n = 15;
    for (let i = 0; i < n; i++) {
      ctx.save();
      ctx.rotate(rot + (i * TAU) / n);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.62, r * 0.13, r * 0.4, 0, 0, TAU);
      ctx.fillStyle = "#fff8f3";
      ctx.fill();
      ctx.strokeStyle = "rgba(230,170,190,0.55)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.3);
    g.addColorStop(0, "#ffe27a");
    g.addColorStop(1, "#f2b445");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.27, 0, TAU);
    ctx.fill();
  }

  function drawTulip(r, col) {
    const [hh, ss, ll] = col;
    const hgt = r * 1.5, wd = r * 0.62;
    const petal = (dx, lean, light) => {
      ctx.save();
      ctx.translate(dx, 0);
      ctx.rotate(lean);
      ctx.beginPath();
      ctx.moveTo(-wd * 0.5, 0);
      ctx.bezierCurveTo(-wd * 0.75, -hgt * 0.5, -wd * 0.35, -hgt * 0.9, 0, -hgt);
      ctx.bezierCurveTo(wd * 0.35, -hgt * 0.9, wd * 0.75, -hgt * 0.5, wd * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = `hsl(${hh},${ss}%,${light}%)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${hh},${ss}%,${light - 22}%,0.6)`;
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    };
    ctx.translate(0, r * 0.65);
    petal(-wd * 0.28, -0.16, ll - 8);
    petal(wd * 0.28, 0.16, ll - 8);
    petal(0, 0, ll);
  }

  function drawLeaf(x, y, ang, len, grow) {
    if (grow <= 0) return;
    const L = len * grow, Wd = L * 0.34;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(L * 0.25, -Wd, L * 0.75, -Wd * 0.8, L, 0);
    ctx.bezierCurveTo(L * 0.75, Wd * 0.8, L * 0.25, Wd, 0, 0);
    const g = ctx.createLinearGradient(0, 0, L, 0);
    g.addColorStop(0, "#3f8a5c");
    g.addColorStop(1, "#7cc78f");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(20,60,35,0.55)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(L * 0.9, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawCone(a) {
    if (a <= 0) return;
    const top = ay - W * 0.42, hw = W * 0.29;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(ax - W * 0.1, ay - W * 0.22, ax - hw, top);
    ctx.quadraticCurveTo(ax, top + W * 0.07, ax + hw, top);
    ctx.quadraticCurveTo(ax + W * 0.1, ay - W * 0.22, ax, ay);
    ctx.closePath();
    const g = ctx.createLinearGradient(ax - hw, 0, ax + hw, 0);
    g.addColorStop(0, "#f1b9c8");
    g.addColorStop(0.5, "#fbdbe3");
    g.addColorStop(1, "#e59db1");
    ctx.fillStyle = g;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(ax + W * 0.02, ay - W * 0.2, ax - W * 0.02, top + W * 0.05);
    ctx.strokeStyle = "rgba(160,60,90,0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ax - hw, top);
    ctx.quadraticCurveTo(ax, top + W * 0.07, ax + hw, top);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // ribbon + bow
    const ry = ay - W * 0.2;
    ctx.strokeStyle = "#f3c978";
    ctx.lineCap = "round";
    ctx.lineWidth = W * 0.022;
    ctx.beginPath();
    ctx.moveTo(ax - W * 0.135, ry);
    ctx.quadraticCurveTo(ax, ry + W * 0.045, ax + W * 0.135, ry);
    ctx.stroke();

    const by = ry + W * 0.03;
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(ax, by);
      ctx.rotate(s * 0.5);
      ctx.beginPath();
      ctx.ellipse(s * W * 0.048, 0, W * 0.05, W * 0.026, 0, 0, TAU);
      ctx.fillStyle = "rgba(243,201,120,0.4)";
      ctx.fill();
      ctx.lineWidth = W * 0.011;
      ctx.stroke();
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(ax, by);
      ctx.quadraticCurveTo(ax + s * W * 0.02, by + W * 0.05, ax + s * W * 0.045, by + W * 0.09);
      ctx.lineWidth = W * 0.012;
      ctx.stroke();
    }
    ctx.fillStyle = "#f3c978";
    ctx.beginPath();
    ctx.arc(ax, by, W * 0.017, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- frame ---------- */
  function frame(now) {
    requestAnimationFrame(frame);
    if (!w) return;
    const t = reduce ? 99 : (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);

    // baby's breath
    for (const f of fillers) {
      const p = easeOut(clamp((t - f.delay) / 1.4));
      if (p <= 0) continue;
      strokeStem(f.base, f.cp, f.tip, p, "#6fb184", Math.max(1, W * 0.004));
      if (p > 0.85) {
        ctx.fillStyle = "rgba(255,250,248,0.92)";
        for (const d of f.dots) { ctx.beginPath(); ctx.arc(f.tip.x + d.dx, f.tip.y + d.dy, d.s, 0, TAU); ctx.fill(); }
      }
    }

    for (const l of leaves) drawLeaf(l.x, l.y, l.ang, l.len, easeOut(clamp((t - l.delay) / 1.2)));

    const order = [...heads].sort((a, b) => b.ring - a.ring);
    const state = new Map();
    for (const hd of order) {
      const p = easeOut(clamp((t - hd.delay) / 1.3));
      const sway = reduce ? { x: 0, y: 0 } : { x: Math.sin(t * 0.8 + hd.phase) * W * 0.006 * p, y: Math.cos(t * 0.7 + hd.phase) * W * 0.003 * p };
      state.set(hd, { p, sway });
      if (p > 0) strokeStem(hd.base, hd.cp, { x: hd.hx + sway.x, y: hd.hy + sway.y }, p, "#4f9a6a", Math.max(1.5, W * 0.009));
    }

    for (const hd of order) {
      const { p, sway } = state.get(hd);
      const open = easeBack(clamp((t - hd.delay - 0.9) / 1.5));
      if (p < 1 && open <= 0) continue;
      if (open <= 0.02) continue;
      const pos = stemPt(hd, p, sway);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate((reduce ? 0 : Math.sin(t * 0.9 + hd.phase) * 0.05) + (hd.type === "tulip" ? ((hd.hx - ax) / W) * 0.5 : 0));
      const r = hd.r * Math.max(open, 0);
      if (hd.type === "rose") drawRose(r, hd.col, hd.rot);
      else if (hd.type === "daisy") drawDaisy(r, hd.rot);
      else drawTulip(r, hd.col);
      ctx.restore();
    }

    drawCone(reduce ? 1 : clamp(t / 0.8));
  }

  new ResizeObserver(build).observe(cv);
  build();
  requestAnimationFrame(frame);

  /* ---------- text: name, quotes, next button ---------- */
  const cfg = window.LOVE || {};
  const hello = document.getElementById("hello");
  if (cfg.name) hello.textContent = "for " + cfg.name;

  const QUOTES = [
    "you are my favourite coincidence.",
    "every day with you is my favourite day.",
    "I'd find you in every universe.",
    "you make ordinary days feel like magic.",
    "home is wherever you are.",
    "loving you is the easiest thing I've ever done.",
    "you're the little piece of forever I get to call mine.",
    "of all the people in the world, it's you. always you.",
    "your smile is my favourite place to rest.",
    "I love you more than these words can hold.",
  ];

  const quote = document.getElementById("quote");
  const next = document.getElementById("next");
  let qi = 0;

  function showQuote() {
    quote.textContent = QUOTES[qi % QUOTES.length];
    quote.classList.add("show");
    qi++;
    setTimeout(() => quote.classList.remove("show"), reduce ? 4200 : 3800);
    setTimeout(showQuote, reduce ? 4400 : 5100);
  }

  setTimeout(showQuote, reduce ? 200 : 2600);
  setTimeout(() => next.classList.add("ready"), reduce ? 400 : 7000);
})();
