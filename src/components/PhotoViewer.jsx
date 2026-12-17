import { useLayoutEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./PhotoViewer.css";

export default function PhotoViewer({ photo, index, count, onPrevious, onNext, onClose }) {
  const dialogRef = useRef(null);
  const start = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function handleKey(event) {
    // Keep Escape and Tab inside the native dialog, away from the flip modal.
    event.stopPropagation();
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.key === "ArrowLeft") onPrevious();
      else onNext();
    }
  }

  function finishSwipe(event) {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.clientX;
    const dy = touch.clientY - start.current.clientY;
    start.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) onNext();
    else onPrevious();
  }

  return (
    <dialog
      className="photo-viewer"
      ref={dialogRef}
      aria-label="Photo viewer"
      onKeyDown={handleKey}
      onCancel={onClose}
    >
      <button type="button" className="photo-viewer__close" onClick={onClose} aria-label="Close viewer">
        <X aria-hidden="true" />
      </button>
      <img
        key={photo.id}
        src={photo.image}
        alt={photo.alt}
        decoding="async"
        onTouchStart={({ touches }) => { start.current = touches.length === 1 ? touches[0] : null; }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={finishSwipe}
      />
      <div className="photo-viewer__controls">
        {count > 1 && (
          <button type="button" onClick={onPrevious} aria-label="Previous photo">
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        <span aria-live="polite" aria-atomic="true">{index + 1} / {count}</span>
        {count > 1 && (
          <button type="button" onClick={onNext} aria-label="Next photo">
            <ChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </dialog>
  );
}
