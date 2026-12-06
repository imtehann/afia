// Twinkling stars + drifting petals behind every page.
// Set data-petals="off" on <body> to turn the petals off.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.createElement("canvas");
  cv.id = "bg";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  const petalsOn = document.body.dataset.petals !== "off";
  const TAU = Math.PI * 2;
  let w = 0, h = 0, stars = [], petals = [];

  function init() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const n = Math.round((w * h) / 5200);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.3 + Math.random() * 1.1,
      ph: Math.random() * TAU,
      sp: 0.4 + Math.random() * 1.4,
      big: Math.random() < 0.05,
    }));

    petals = petalsOn
      ? Array.from({ length: reduce ? 6 : 16 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          s: 5 + Math.random() * 6,
          vy: 16 + Math.random() * 26,
          amp: 14 + Math.random() * 26,
          ph: Math.random() * TAU,
          rot: Math.random() * TAU,
          vr: (Math.random() - 0.5) * 1.6,
          a: 0.35 + Math.random() * 0.35,
        }))
      : [];
  }

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      const tw = reduce ? 0.7 : 0.5 + 0.5 * Math.sin(t * s.sp + s.ph);
      ctx.globalAlpha = 0.25 + 0.75 * tw;
      ctx.fillStyle = "#fff4ee";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, TAU);
      ctx.fill();
      if (s.big) {
        ctx.strokeStyle = "rgba(255,225,235,0.7)";
        ctx.lineWidth = 0.6;
        const l = 4 + 3 * tw;
        ctx.beginPath();
        ctx.moveTo(s.x - l, s.y); ctx.lineTo(s.x + l, s.y);
        ctx.moveTo(s.x, s.y - l); ctx.lineTo(s.x, s.y + l);
        ctx.stroke();
      }
    }

    for (const p of petals) {
      if (!reduce) {
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      }
      const x = p.x + Math.sin(t * 0.6 + p.ph) * p.amp;
      ctx.save();
      ctx.globalAlpha = p.a;
      ctx.translate(x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "#ff9fb8";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.s * 0.55, p.s, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(init, 150); });
  init();
  requestAnimationFrame(frame);
})();
