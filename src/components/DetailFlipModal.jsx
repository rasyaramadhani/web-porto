import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PhotoGallery from "./PhotoGallery";
import "./DetailFlipModal.css";

const EXIT_DURATION = 760;

function DetailFlipModal({ open, item, onClose, opener, children }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const isClosingRef = useRef(false);

  useEffect(() => {
    if (!open || !item) return undefined;

    openerRef.current = opener ?? document.activeElement;
    isClosingRef.current = false;
    setIsClosing(false);
    setIsMounted(true);

  }, [open, item, opener]);

  useLayoutEffect(() => {
    if (!isMounted || !opener) return;
    const root = document.documentElement;
    const { scrollbarGutter, overflowY } = root.style;
    if (root.clientWidth < window.innerWidth) root.style.scrollbarGutter = "stable";
    root.style.overflowY = "hidden";
    return () => {
      root.style.overflowY = overflowY;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, [isMounted, opener]);

  useLayoutEffect(() => {
    if (!isMounted || !opener) return;
    // Re-measure the actual icon on exit, including any responsive layout changes.
    const source = (opener.querySelector("svg") ?? opener).getBoundingClientRect();
    const panel = dialogRef.current;
    const frame = panel.parentElement.getBoundingClientRect();
    panel.style.setProperty("--origin-x", source.left + source.width / 2 - frame.left - frame.width / 2 + "px");
    panel.style.setProperty("--origin-y", source.top + source.height / 2 - frame.top - frame.height / 2 + "px");
    panel.style.setProperty("--origin-scale", source.width / panel.offsetWidth);
  }, [isMounted, isClosing, opener]);

  useEffect(() => {
    if (isMounted) closeButtonRef.current?.focus();
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return undefined;
    const onKeyDown = (event) => handleKeyDown(event);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMounted]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  function finishClose() {
    if (!isClosingRef.current) return;
    window.clearTimeout(closeTimerRef.current);
    isClosingRef.current = false;
    setIsMounted(false);
    setIsClosing(false);
    onClose?.();
    window.requestAnimationFrame(() => openerRef.current?.focus?.({ preventScroll: Boolean(opener) }));
  }

  function startClose() {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(finishClose, EXIT_DURATION + 80);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      startClose();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll(
      'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handlePanelAnimationEnd(event) {
    if (event.target === event.currentTarget && isClosing) finishClose();
  }

  if (!isMounted || !item) return null;

  return createPortal(
    <div
      className={`detail-modal${opener ? " detail-modal--anchored" : ""}${isClosing ? " detail-modal--closing" : ""}`}
      onClick={startClose}
    >
      <section
        className={`detail-modal__panel${isClosing ? " detail-modal__panel--closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
        onAnimationEnd={handlePanelAnimationEnd}
      >
        {children ?? <PhotoGallery photos={item.photos || []} item={item} />}
        <button
          className="detail-modal__close"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            startClose();
          }}
          ref={closeButtonRef}
        >
          <span aria-hidden="true">×</span> Close
        </button>
      </section>
    </div>,
    document.body,
  );
}

export default DetailFlipModal;
