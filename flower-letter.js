// Page 3: thousands of dots grow into a rose, rearrange into "my sweetest girl",
// then scatter into fireflies while the letter fades in.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.getElementById("fx");
  const ctx = cv.getContext("2d");
  const letter = document.getElementById("letter");
  const caption = document.getElementById("caption");
  const skip = document.getElementById("skip");
  const again = document.getElementById("again");
  const TAU = Math.PI * 2;
  const rand = Math.random;

  /* ---------- letter reveal ---------- */
  const fadeIns = letter.querySelectorAll(".line, .sign");
  function showLetter() {
    letter.classList.add("on");
    skip.hidden = true;
    caption.classList.remove("show");
    if (reduce || !("IntersectionObserver" in window)) {
      fadeIns.forEach((el) => el.classList.add("seen"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); } });
    }, { root: letter, threshold: 0.2 });
    fadeIns.forEach((el) => io.observe(el));
  }

  again.addEventListener("click", () => location.reload());

  if (reduce) {
    skip.hidden = true;
    cv.style.display = "none";
    showLetter();
    return;
  }

  /* ---------- canvas ---------- */
  let w = 0, h = 0, parts = [], phase = -1, phaseT = 0, timers = [];

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function newParticle(x, y) {
    return {
      x, y, tx: x, ty: y, hx: x, hy: y,
      r: 255, g: 200, b: 215, tr: 255, tg: 200, tb: 215,
      a: 0, ta: 1, delay: 0,
      s: 0.025 + rand() * 0.045,
      sw: rand() * 2 - 1,
      seed: rand() * 1000,
      z: 1.3 + rand() * 1.4,
    };
  }

  /* ---------- targets: the flower ---------- */
  function flowerTargets() {
    const out = [];
    const cx = w / 2;
    const Rr = Math.min(w * 0.36, h * 0.21);
    const headY = h * 0.38;
    const baseY = h * 0.9;
    const P0 = { x: cx, y: baseY };
    const C = { x: cx - Rr * 0.7, y: (baseY + headY) / 2 };
    const P1 = { x: cx, y: headY + Rr * 0.2 };
    const q = (t) => {
      const a = (1 - t) ** 2, b = 2 * (1 - t) * t, c = t * t;
      return { x: a * P0.x + b * C.x + c * P1.x, y: a * P0.y + b * C.y + c * P1.y };
    };
    const tan = (t) => {
      const dx = 2 * (1 - t) * (C.x - P0.x) + 2 * t * (P1.x - C.x);
      const dy = 2 * (1 - t) * (C.y - P0.y) + 2 * t * (P1.y - C.y);
      const l = Math.hypot(dx, dy) || 1;
      return { x: dx / l, y: dy / l };
    };

    // stem
    for (let i = 0; i < 520; i++) {
      const t = i / 519, p = q(t), n = tan(t), j = (rand() - 0.5) * 3.2;
      out.push({ x: p.x - n.y * j, y: p.y + n.x * j, c: [70 + rand() * 40, 170 + rand() * 50, 110 + rand() * 30], d: 0.1 + t * 1.6 });
    }

    // leaves
    const leaf = (t, side) => {
      const p = q(t), n = tan(t);
      const ang = Math.atan2(n.y, n.x) + side * 0.95;
      const L = Rr * 0.9, dx = Math.cos(ang), dy = Math.sin(ang);
      for (let i = 0; i < 300; i++) {
        const u = rand();
        const v = rand() < 0.4 ? (rand() < 0.5 ? -1 : 1) : rand() * 2 - 1;
        const wd = Math.sin(Math.PI * u) * L * 0.2;
        out.push({
          x: p.x + dx * u * L - dy * v * wd,
          y: p.y + dy * u * L + dx * v * wd,
          c: [80 + rand() * 40, 185 + rand() * 50, 120 + rand() * 30],
          d: 1.2 + t * 0.5 + u * 0.7,
        });
      }
    };
    leaf(0.38, -1);
    leaf(0.58, 1);

    // rose head: layered petals, inner layers open first
    const layers = 8;
    const inner = [185, 35, 75], outer = [255, 150, 180];
    for (let L = 0; L < layers; L++) {
      const f = L / (layers - 1);
      const rl = Rr * (0.2 + 0.8 * f);
      const petals = L < 3 ? 4 : 5;
      const cnt = 230 + L * 75;
      for (let k = 0; k < cnt; k++) {
        const pi = Math.floor(rand() * petals);
        const ang = (pi * TAU) / petals + L * 0.66;
        const u = 0.1 + 0.9 * Math.pow(rand(), 0.8);
        const edge = rand() < 0.5;
        const v = edge ? (rand() < 0.5 ? -1 : 1) * (0.9 + rand() * 0.1) : rand() * 2 - 1;
        const hw = Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.04)) * rl * 0.5 * (0.85 + 0.15 * u);
        const lx = v * hw, ly = -u * rl;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const mix = f * 0.85 + u * 0.15 + (edge ? 0.12 : 0);
        const c = [0, 1, 2].map((i) => Math.min(255, inner[i] + (outer[i] - inner[i]) * mix + (rand() - 0.5) * 18));
        out.push({ x: cx + lx * ca - ly * sa, y: headY + lx * sa + ly * ca, c, d: 2.0 + f * 1.7 + rand() * 0.5 });
      }
    }
    return out;
  }

  /* ---------- targets: the words ---------- */
  function textTargets() {
    const off = document.createElement("canvas");
    off.width = w; off.height = h;
    const o = off.getContext("2d");
    let fs = Math.min(w * 0.17, 150, h * 0.19);
    const font = () => `italic 600 ${fs}px "Cormorant Garamond", Georgia, serif`;
    o.font = font();
    while (o.measureText("my sweetest").width > w * 0.84 && fs > 20) { fs *= 0.95; o.font = font(); }
    o.fillStyle = "#fff";
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.strokeStyle = "#fff";
    o.lineWidth = fs * 0.035;
    o.lineJoin = "round";
    for (const [txt, y] of [["my sweetest", h * 0.42 - fs * 0.55], ["girl", h * 0.42 + fs * 0.6]]) {
      o.fillText(txt, w / 2, y);
      o.strokeText(txt, w / 2, y);
    }

    const data = o.getImageData(0, 0, w, h).data;
    let step = Math.max(3, Math.round(fs / 26));
    const palette = [[255, 226, 235], [255, 190, 210], [248, 201, 120], [255, 255, 255], [255, 160, 190]];
    let pts = [];
    for (let tries = 0; tries < 4; tries++) {
      pts = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 140) pts.push([x, y]);
        }
      }
      if (pts.length < 6500) break;
      step += 1;
    }
    return pts.map(([x, y]) => ({
      x: x + (rand() - 0.5) * step * 0.7,
      y: y + (rand() - 0.5) * step * 0.7,
      c: palette[Math.floor(rand() * palette.length)],
      d: rand() * 0.7,
    }));
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function assign(targets, speedScale = 1) {
    while (parts.length < targets.length) {
      const p = newParticle(w / 2 + (rand() - 0.5) * w * 0.3, h * 0.4 + (rand() - 0.5) * h * 0.2);
      p.a = 0;
      parts.push(p);
    }
    const mapped = shuffle(targets.slice());
    parts.forEach((p, i) => {
      const t = mapped[i];
      if (t) {
        p.tx = t.x; p.ty = t.y;
        p.tr = t.c[0]; p.tg = t.c[1]; p.tb = t.c[2];
        p.ta = 1; p.delay = t.d;
        p.s = (0.025 + rand() * 0.045) * speedScale;
      } else {
        p.ta = 0; p.delay = rand() * 0.6;
      }
    });
  }

  function ambient() {
    parts.forEach((p, i) => {
      p.hx = rand() * w;
      p.hy = rand() * h;
      p.tx = p.hx; p.ty = p.hy;
      const c = [[255, 226, 235], [255, 190, 210], [248, 201, 120]][i % 3];
      p.tr = c[0]; p.tg = c[1]; p.tb = c[2];
      p.ta = i % 5 === 0 ? 0.7 : 0;
      p.s = 0.008 + rand() * 0.012;
      p.delay = rand() * 1.4;
    });
  }

  /* ---------- timeline ---------- */
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function say(text, ms) {
    later(() => { caption.textContent = text; caption.classList.add("show"); }, ms);
  }

  function go(next, now = performance.now()) {
    if (next === phase) return;
    phase = next;
    phaseT = now;
    timers.forEach(clearTimeout);
    timers = [];
    if (next === 0) {
      // start everything scattered below the screen, invisible
      parts = [];
      const targets = flowerTargets();
      for (let i = 0; i < targets.length; i++) {
        const p = newParticle(w / 2 + (rand() - 0.5) * w * 0.9, h * (0.75 + rand() * 0.35));
        p.a = 0;
        parts.push(p);
      }
      assign(targets, 1);
      say("a flower, coded just for you.", 600);
      later(() => caption.classList.remove("show"), 4400);
      say("every petal is something I love about you.", 5200);
      later(() => caption.classList.remove("show"), 8800);
    } else if (next === 1) {
      caption.classList.remove("show");
      assign(textTargets(), 0.9);
    } else {
      assign([], 1);
      ambient();
      later(showLetter, 500);
    }
  }

  skip.addEventListener("click", () => go(2));

  /* ---------- loop ---------- */
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const el = (now - phaseT) / 1000;

    if (phase === 0 && el > 10) go(1, now);
    else if (phase === 1 && el > 4.8) go(2, now);

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    for (const p of parts) {
      if (phase === 2) {
        p.tx = p.hx + Math.sin(now * 0.0004 + p.seed) * 28;
        p.ty = p.hy + Math.cos(now * 0.00033 + p.seed * 1.7) * 28;
      }
      if (el >= p.delay) {
        const k = 1 - Math.exp(-p.s * dt * 60);
        const dx = p.tx - p.x, dy = p.ty - p.y;
        p.x += dx * k - dy * k * 0.3 * p.sw;
        p.y += dy * k + dx * k * 0.3 * p.sw;
        p.r += (p.tr - p.r) * k;
        p.g += (p.tg - p.g) * k;
        p.b += (p.tb - p.b) * k;
        p.a += (p.ta - p.a) * Math.min(1, k * 1.6);
      }
      if (p.a < 0.02) continue;
      const shimmer = phase === 2 ? 0 : Math.sin(now * 0.003 + p.seed) * 0.6;
      ctx.fillStyle = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${p.a.toFixed(2)})`;
      ctx.fillRect(p.x + shimmer, p.y - shimmer, p.z, p.z);
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // Rebuild only if the width changes (rotating a phone); height changes when the URL bar hides.
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastW) > 80 && phase < 2) location.reload();
  });

  size();
  if (document.fonts && document.fonts.load) {
    document.fonts.load('italic 600 80px "Cormorant Garamond"').catch(() => {});
  }
  go(0);
  requestAnimationFrame(frame);
})();
