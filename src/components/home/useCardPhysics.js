import { useLayoutEffect, useRef } from "react";

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function createPhysics(art, reduced) {
  const rig = art.querySelector(".pass-rig");
  const lanyard = art.querySelector(".pass-lanyard");
  const strands = Array.from(lanyard.querySelectorAll(".pass-lanyard__strand"));
  const connector = rig.querySelector(".pass-swivel-connector");
  const state = { x: 0, y: 0, angle: 0, vx: 0, vy: 0, spin: 0 };
  let frame, previous, width, height, depth, spread, restLength, limits;

  function measure() {
    const box = art.getBoundingClientRect();
    const mobile = window.innerWidth <= 740;
    const hero = art.closest(".home-hero").getBoundingClientRect();
    const top = Math.max(0, box.top - hero.top);
    width = box.width;
    height = box.height;
    // The straps meet 83% up the 80 × 104 connector, above the card slot.
    depth = top + height * .0535 - width * (.286 * .83 - .01);
    spread = Math.max(28, depth * Math.tan((mobile ? 18 : 14) * Math.PI / 180));
    restLength = Math.hypot(depth, spread);
    lanyard.style.top = -top + "px";
    lanyard.style.width = width + "px";
    lanyard.style.height = height + top + "px";
    lanyard.setAttribute("viewBox", `0 0 ${width} ${height + top}`);
    const reach = Math.min(box.width * .66, Math.max(54, depth * 1.12));
    const inset = box.height * .14 + 8;
    const bottom = window.innerHeight - (window.innerWidth <= 900 ? 98 : 12);
    limits = {
      left: Math.max(-reach, Math.min(0, inset - box.left)),
      right: Math.min(reach, Math.max(0, document.documentElement.clientWidth - box.right - inset)),
      up: -Math.max(0, Math.min(70, depth * .54, box.top - 24)),
      down: Math.max(0, Math.min(140, box.height * .38, bottom - box.bottom, depth * .83 + 24)),
    };
    return box;
  }

  function render() {
    const { x, y, angle } = state;
    rig.style.transform = `translate3d(${x}px,${y}px,0)`;
    rig.style.setProperty("--swing", angle + "deg");
    rig.style.setProperty("--drag-shadow", -x * .1 + "px");
    connector.style.setProperty("--connector-angle", Math.atan2(x, Math.max(1, depth + y)) + "rad");
    const endY = depth + y;
    strands.forEach((strand, i) => {
      const startX = width / 2 + (i ? spread : -spread);
      const endX = width / 2 + x + (i ? 2 : -2);
      const dx = endX - startX;
      const distance = Math.hypot(dx, endY);
      const slack = clamp(restLength * .035 + (restLength - distance) * .45, 0, 20);
      const path = `M${startX} 0 C${startX + dx * .33} ${endY * .33 + slack * .35},${startX + dx * .68} ${endY * .68 + slack},${endX} ${endY}`;
      const tension = clamp((distance - restLength) / Math.max(1, restLength * .22), 0, 1);
      strand.style.opacity = String(clamp(endY / 26, 0, 1));
      strand.querySelectorAll("[data-strap-path]").forEach((line) => {
        line.setAttribute("d", path);
        if (line.classList.contains("pass-lanyard__shadow")) line.style.strokeWidth = 24 + tension * 2 + "px";
        if (line.classList.contains("pass-lanyard__fabric")) line.style.strokeWidth = 19 + tension * 2 + "px";
        if (line.classList.contains("pass-lanyard__weave")) line.style.strokeWidth = 13 + tension + "px";
      });
    });
  }

  function stop() {
    cancelAnimationFrame(frame);
    state.vx = state.vy = state.spin = 0;
  }

  function settle() {
    stop();
    state.x = state.y = state.angle = 0;
    rig.style.opacity = "1";
    art.removeAttribute("data-moving");
    render();
  }

  function enter() {
    const box = measure();
    if (reduced || box.bottom < 0) return settle();
    const distance = box.bottom + 28;
    const start = performance.now() + 100;
    function drop(now) {
      const t = Math.max(0, (now - start) / 1000);
      if (t >= 1.65) return settle();
      const p = Math.min(1, t / .76);
      const bounce = Math.max(0, t - .76);
      state.y = -distance * (1 - p * p * (3 - 2 * p))
        + box.height * .044 * Math.sin(14 * bounce) * Math.exp(-4.8 * bounce);
      state.angle = -8 * (1 - p) + 2.4 * Math.cos(bounce * 11) * Math.exp(-3.6 * bounce);
      rig.style.opacity = Math.min(1, p * 1.5);
      render();
      frame = requestAnimationFrame(drop);
    }
    drop(performance.now());
  }

  function grab() {
    stop();
    measure();
    rig.style.opacity = "1";
    return { x: state.x, y: state.y };
  }

  function pull(x, y) {
    art.dataset.moving = "true";
    state.x = clamp(x, limits.left, limits.right);
    state.y = clamp(y, limits.up, limits.down);
    state.angle = reduced ? 0 : clamp(-state.x * .04, -5, 5);
    render();
  }

  function release(vx, vy) {
    if (reduced) return settle();
    state.vx = clamp(vx * .32, -360, 360);
    state.vy = clamp(vy * .28, -270, 270);
    state.spin = clamp(-state.vx * .13, -42, 42);
    previous = performance.now();
    function tick(now) {
      const dt = clamp((now - previous) / 1000, 0, .032);
      previous = now;
      state.vx += (-108 * state.x - 13 * state.vx) * dt;
      state.vy += (-145 * state.y - 17 * state.vy) * dt;
      state.x = clamp(state.x + state.vx * dt, limits.left, limits.right);
      state.y = clamp(state.y + state.vy * dt, limits.up, limits.down);
      // Gravity restores the angle while lateral acceleration drives the swing.
      const gravity = -4200 * Math.sin(state.angle * Math.PI / 180);
      state.spin += (gravity - 7.4 * state.spin + state.x * 2.1) * dt;
      state.angle = clamp(state.angle + state.spin * dt, -6, 6);
      if (Object.values(state).every(value => Math.abs(value) < .12)) return settle();
      render();
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  return { grab, pull, release, enter, settle, measure, stop };
}

export default function useCardPhysics(art, ready, reduced) {
  const physics = useRef(null);
  useLayoutEffect(() => {
    if (!ready) return;
    const engine = createPhysics(art.current, reduced);
    physics.current = engine;
    engine.enter();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) engine.settle();
    });
    observer.observe(art.current);
    function resize() {
      engine.measure();
      engine.settle();
    }
    window.addEventListener("resize", resize);
    return () => {
      engine.stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      physics.current = null;
    };
  }, [art, ready, reduced]);
  return physics;
}
