const desktop = { count: 96, radius: 148 };
const tablet = { count: 58, radius: 116 };
const mobile = { count: 33, radius: 88 };
const rippleDuration = 850;
const excluded = [
  "button", "a", "nav", "header", "input", "textarea", "select", "label", "summary", "dialog",
  "p", "h1", "h2", "h3", "img", "video", "audio", "iframe",
  "[role]", "[tabindex]", "[contenteditable]", ".profile-visual", ".skill-card", ".skills-stage",
  "#projects", ".detail-modal", ".info-card", ".journey-card", ".personal-statement",
].join(",");

export function createConstellation(layer, canvas, light) {
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hover = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 761px)");
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  let width, height, radius, dots;
  let paused = true;
  let running;
  let frame, last = 0, clock = 0, scrollOffset = 0;
  let mouseX = -500, mouseY = -500;
  const waves = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const preset = width < 720 ? mobile : width < 1024 ? tablet : desktop;
    radius = preset.radius;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep the same seeded constellation as Rasya-Preview on every resize.
    let seed = 78;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    dots = Array.from({ length: preset.count }, () => ({
      baseX: random() * width, baseY: random() * height,
      size: .6 + random() * 1.3, phase: random() * 6.28,
      dx: 0, dy: 0,
    }));
    paint(0);
  }

  function paint(dt) {
    ctx.clearRect(0, 0, width, height);
    clock += dt;
    if (running) scrollOffset = window.scrollY * .055;
    const ease = 1 - Math.exp(-dt / 95);
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const x = dot.baseX + 17 * Math.sin(dot.phase + clock * .00038);
      const y = (dot.baseY + 18 * Math.cos(dot.phase + clock * .00031)
        - scrollOffset % height + 2 * height) % height;
      const distance = Math.hypot(x - mouseX, y - mouseY);
      const force = Math.max(0, 1 - distance / 140) * .55;
      dot.dx += ((x - mouseX) * force - dot.dx) * ease;
      dot.dy += ((y - mouseY) * force - dot.dy) * ease;
      dot.x = x + dot.dx;
      dot.y = y + dot.dy;

      for (let j = 0; j < i; j++) {
        const other = dots[j];
        const distanceSq = (dot.x - other.x) ** 2 + (dot.y - other.y) ** 2;
        if (distanceSq >= radius * radius) continue;
        ctx.strokeStyle = `rgba(223,186,126,${.3 * (1 - Math.sqrt(distanceSq) / radius)})`;
        ctx.beginPath();
        ctx.moveTo(dot.x, dot.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
      ctx.fillStyle = "#edc680a8";
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      ctx.fill();
    }

    while (waves.length && clock - waves[0].start >= rippleDuration) waves.shift();
    for (const wave of waves) {
      const progress = (clock - wave.start) / rippleDuration;
      ctx.strokeStyle = `rgba(240,199,130,${.55 * (1 - progress)})`;
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, 8 + 155 * progress, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function tick(time) {
    if (time - last > 31) {
      paint(Math.min(50, time - last));
      last = time;
    }
    frame = requestAnimationFrame(tick);
  }

  function clearPointer() {
    mouseX = mouseY = -500;
    light.style.opacity = "0";
  }

  function sync() {
    const active = !paused && !reduced.matches && !document.hidden && !document.querySelector(".detail-modal");
    if (active === running) return;
    running = active;
    layer.dataset.running = String(running);
    if (running) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      clearPointer();
      waves.length = 0;
      paint(0);
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (!running || !hover.matches || event.pointerType === "touch") return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    light.style.opacity = "1";
    light.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  }, options);
  document.documentElement.addEventListener("pointerleave", clearPointer, options);
  hover.addEventListener("change", clearPointer, options);
  document.addEventListener("click", (event) => {
    if (!running || !event.detail || event.defaultPrevented || event.target.closest(excluded)) return;
    if (waves.length === 4) waves.shift();
    waves.push({ x: event.clientX, y: event.clientY, start: clock });
  }, options);
  window.addEventListener("resize", resize, options);
  document.addEventListener("visibilitychange", sync, options);
  reduced.addEventListener("change", sync, options);
  // DetailFlipModal portals are direct children of body, including during reverse flip.
  const modals = new MutationObserver(sync);
  modals.observe(document.body, { childList: true });
  resize();

  return {
    setPaused(value) {
      paused = value;
      sync();
    },
    destroy() {
      events.abort();
      modals.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
