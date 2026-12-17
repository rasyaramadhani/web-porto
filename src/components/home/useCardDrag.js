import { useRef } from "react";

export default function useCardDrag(physics, resetTilt) {
  const hold = useRef(null);
  const blockClick = useRef(false);

  function down(event) {
    if (!event.isPrimary || event.button !== 0 || hold.current || !physics.current) return;
    const node = event.currentTarget;
    node.setPointerCapture(event.pointerId);
    node.dataset.held = "true";
    blockClick.current = false;
    hold.current = {
      id: event.pointerId, node, origin: physics.current.grab(),
      x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY,
      time: event.timeStamp, vx: 0, vy: 0,
    };
    resetTilt();
  }

  function move(event) {
    const drag = hold.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!blockClick.current && Math.hypot(dx, dy) < 7) return;
    blockClick.current = true;
    const dt = Math.max(8, event.timeStamp - drag.time);
    drag.vx = (event.clientX - drag.lastX) * 1000 / dt;
    drag.vy = (event.clientY - drag.lastY) * 1000 / dt;
    drag.time = event.timeStamp;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    physics.current?.pull(drag.origin.x + dx, drag.origin.y + dy);
  }

  function end(event) {
    const drag = hold.current;
    if (!drag || event.pointerId !== drag.id) return;
    const cancelled = event.type !== "pointerup";
    if (cancelled) blockClick.current = true;
    hold.current = null;
    drag.node.removeAttribute("data-held");
    if (drag.node.hasPointerCapture(drag.id)) drag.node.releasePointerCapture(drag.id);
    const momentum = !cancelled && blockClick.current && event.timeStamp - drag.time < 85;
    physics.current?.release(momentum ? drag.vx : 0, momentum ? drag.vy : 0);
  }

  return {
    hold,
    blockClick,
    handlers: {
      onPointerDown: down, onPointerMove: move, onPointerUp: end,
      onPointerCancel: end, onLostPointerCapture: end,
      onDragStart: event => event.preventDefault(),
    },
  };
}
