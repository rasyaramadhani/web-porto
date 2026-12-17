import { useEffect } from "react";

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

// Two arcs keep the centre clear even on narrow screens.
function position(index, count, width, height, pad) {
  const upper = index < Math.ceil(count / 2);
  const amount = upper ? Math.ceil(count / 2) : Math.floor(count / 2);
  const slot = upper ? index : index - Math.ceil(count / 2);
  const angle = .43 + (Math.PI - .86) * slot / (amount - 1);
  const x = Math.cos(angle) * (width * .47 - pad);
  const y = Math.sin(angle) * (height * .45 - pad);
  return { x: width / 2 + x, y: height / 2 + (upper ? -y : y) };
}

export default function useFloatingPhysics(layer) {
  useEffect(() => {
    const node = layer.current;
    const icons = Array.from(node.children, (el, index) => ({
      el, phase: Math.random() * Math.PI * 2, speed: 1.25 + index * .12,
      startX: Math.random(), startY: Math.random(), dx: 0, dy: 0, vx: 0, vy: 0,
    }));
    let width, height, size, cursor, frame;
    function resize() {
      width = node.clientWidth;
      height = node.clientHeight;
      size = icons[0].el.offsetWidth;
      icons.forEach((icon, i) => {
        icon.target = position(i, icons.length, width, height, size * .56);
      });
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    const start = performance.now();
    let previous = start;

    function animate(now) {
      const t = (now - start) / 1000;
      const dt = clamp((now - previous) / 1000, 0, .032);
      previous = now;
      const radius = Math.min(142, width * .25);
      const float = Math.min(11, width * .014);
      icons.forEach((icon, i) => {
        const progress = clamp((t - i * .032) / (1.12 + (i % 3) * .07), 0, 1);
        const remaining = (1 - progress) ** 3;
        const angle = t * icon.speed + icon.phase;
        const x = icon.target.x + (width * icon.startX - icon.target.x) * remaining
          + Math.sin(angle) * (float + remaining * width * .16);
        const y = icon.target.y + (height * icon.startY - icon.target.y) * remaining
          + Math.cos(angle) * (float + remaining * height * .16);
        const u = cursor ? x - cursor.x : radius;
        const v = cursor ? y - cursor.y : radius;
        const distance = Math.hypot(u, v);
        const force = Math.max(0, radius - distance) * .68;
        const direction = distance < 1 ? icon.phase : Math.atan2(v, u);
        icon.vx += ((Math.cos(direction) * force - icon.dx) * 210 - 24 * icon.vx) * dt;
        icon.vy += ((Math.sin(direction) * force - icon.dy) * 210 - 24 * icon.vy) * dt;
        icon.dx += icon.vx * dt;
        icon.dy += icon.vy * dt;

        const edge = size * .6;
        const left = clamp(x + icon.dx, edge, width - edge);
        let top = clamp(y + icon.dy, edge, height - edge);
        if (t > .88) {
          const gap = Math.min(width * .17, height * .19, 162) * 1.05 + edge + 15;
          const clearance = Math.min(height * .38, gap) * Math.min(1, (t - .88) / .32);
          top = icon.target.y < height / 2
            ? Math.min(top, height / 2 - clearance)
            : Math.max(top, height / 2 + clearance);
        }
        const rotate = remaining * 95 + Math.sin(angle) * 12;
        const scale = .92 + .11 * Math.cos(angle);
        icon.el.style.opacity = Math.min(1, progress * 5);
        icon.el.style.transform = `translate3d(${left - size / 2}px,${top - size / 2}px,0) rotate(${rotate}deg) rotateX(${remaining * 45}deg) scale(${scale})`;
      });
      if (t < 3.8) frame = requestAnimationFrame(animate);
    }

    const track = event => { cursor = { x: event.clientX, y: event.clientY }; };
    const clear = () => { cursor = null; };
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    const parent = node.parentElement;
    parent.addEventListener("pointermove", track, options);
    parent.addEventListener("pointerdown", track, options);
    parent.addEventListener("pointerleave", clear, options);
    parent.addEventListener("pointercancel", clear, options);
    parent.addEventListener("pointerup", event => {
      if (event.pointerType !== "mouse") clear();
    }, options);
    frame = requestAnimationFrame(animate);
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [layer]);
}
