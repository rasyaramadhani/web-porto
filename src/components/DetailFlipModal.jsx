import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./DetailFlipModal.css";

const EXIT_DURATION = 760;

function DetailFlipModal({ open, item, onClose }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const isClosingRef = useRef(false);

  useEffect(() => {
    if (!open || !item) return undefined;

    openerRef.current = document.activeElement;
    isClosingRef.current = false;
    setIsClosing(false);
    setIsMounted(true);

  }, [open, item]);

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
    window.requestAnimationFrame(() => openerRef.current?.focus?.());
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
      className={`detail-modal${isClosing ? " detail-modal--closing" : ""}`}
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
        <div className="detail-modal__visual">
          <img src={item.image} alt={item.imageAlt || item.title} />
          {item.number && <span className="detail-modal__number">{item.number}</span>}
        </div>
        <div className="detail-modal__content">
          <div className="detail-modal__copy">
            {item.category && <p className="detail-modal__category">{item.category}</p>}
            <h2 id="detail-modal-title">{item.title}</h2>
            <p className="detail-modal__description">{item.description}</p>
            {item.period && <p className="detail-modal__period">{item.period}</p>}
          </div>
          <button className="detail-modal__close" type="button" onClick={startClose} ref={closeButtonRef}>
            <span aria-hidden="true">×</span> Close
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}

export default DetailFlipModal;
