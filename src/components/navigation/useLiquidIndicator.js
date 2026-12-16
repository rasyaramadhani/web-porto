import { useLayoutEffect, useRef, useState } from "react";
import { navbarConfig as config, smoothstep } from "./navbarConfig";

const clamp = (n, min, max) => Math.max(min, Math.min(n, max));

export default function useLiquidIndicator(active, navigate, stop, reduced) {
  const nav = useRef(null);
  const glass = useRef(null);
  const bounds = useRef([]);
  const pose = useRef(null);
  const frame = useRef(null);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [preview, setPreview] = useState(null);
  const current = useRef(active);

  function draw(x, width, spark = 25) {
    pose.current = { x, width };
    const style = glass.current.style;
    style.width = width + "px";
    style.transform = `translate3d(${x - width / 2}px,0,0)`;
    style.setProperty("--spark", spark + "%");
  }

  function glide(id, instant = false) {
    const next = bounds.current.find((item) => item.id === id);
    if (!next) return;
    cancelAnimationFrame(frame.current);
    const from = pose.current;
    if (!from || instant || reduced || (from.x === next.x && from.width === next.width)) {
      draw(next.x, next.width);
      return;
    }

    const delta = next.x - from.x;
    const distance = Math.abs(delta);
    const duration = distance <= (from.width + next.width) / 2 + 1
      ? config.shortDistanceDuration : config.indicatorDuration;
    const start = performance.now();
    function move(now) {
      const t = clamp((now - start) / duration, 0, 1);
      const fraction = smoothstep(t);
      const wave = Math.sin(Math.PI * t) * Math.min(1, distance / 130);
      const x = from.x + delta * fraction;
      const width = from.width + (next.width - from.width) * fraction;
      // Limit both edges near the endpoints, including a mid-flight retarget.
      const stretch = Math.min(config.maxStretch * wave, 2 * distance * Math.min(fraction, 1 - fraction));
      draw(x, width + stretch, 25 + (delta > 0 ? 55 : -22) * wave);
      if (t < 1) frame.current = requestAnimationFrame(move);
    }
    frame.current = requestAnimationFrame(move);
  }

  useLayoutEffect(() => {
    const bar = nav.current;
    function measure() {
      const box = bar.getBoundingClientRect();
      bounds.current = Array.from(bar.querySelectorAll("a[data-id]"), (link) => {
        const rect = link.getBoundingClientRect();
        return { id: link.dataset.id, x: rect.left - box.left + rect.width / 2, width: rect.width };
      });
      if (!gesture.current?.moved) glide(current.current, true);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    bar.querySelectorAll("a[data-id]").forEach((link) => observer.observe(link));
    document.fonts?.addEventListener("loadingdone", measure);
    measure();
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", measure);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  useLayoutEffect(() => {
    current.current = active;
    if (!gesture.current?.moved) glide(active);
  }, [active, preview, reduced]);

  function pointerDown(event) {
    const link = event.target.closest("a[data-id]");
    if (!link || !event.isPrimary || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false };
    link.setPointerCapture(event.pointerId);
    nav.current.dataset.pressed = "true";
  }

  function pointerMove(event) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - drag.startX);
    if (!drag.moved && (dx < config.dragThreshold || dx < Math.abs(event.clientY - drag.startY))) return;
    drag.moved = true;
    cancelAnimationFrame(frame.current);
    const items = bounds.current;
    const local = event.clientX - nav.current.getBoundingClientRect().left;
    const nearest = items.reduce((best, item) =>
      Math.abs(local - item.x) < Math.abs(local - best.x) ? item : best);
    const half = nearest.width / 2;
    const last = items.at(-1);
    const x = clamp(local, half, last.x + last.width / 2 - half);
    draw(x, nearest.width, clamp(50 + (local - x), 10, 90));
    if (drag.choice !== nearest.id) {
      drag.choice = nearest.id;
      setPreview(nearest.id);
    }
  }

  function endGesture(event, cancelled) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved && !cancelled) pointerMove(event);
    gesture.current = null;
    delete nav.current.dataset.pressed;
    suppressClick.current = drag.moved || cancelled;
    setPreview(null);
    if (cancelled) stop();
    else if (drag.moved) navigate(drag.choice);
  }

  function click(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!suppressClick.current || event.detail === 0) navigate(event.currentTarget.dataset.id);
    suppressClick.current = false;
  }

  return {
    nav, glass, preview, click,
    handlers: {
      onPointerDown: pointerDown,
      onPointerMove: pointerMove,
      onPointerUp: (event) => endGesture(event, false),
      onPointerCancel: (event) => endGesture(event, true),
      onLostPointerCapture: (event) => endGesture(event, true),
      onDragStart: (event) => event.preventDefault(),
    },
  };
}
