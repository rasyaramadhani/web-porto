import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus } from "lucide-react";
import ContactQRCode from "./ContactQRCode";

function CopyAction({ label, value }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);
  const manual = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (status !== "manual") return;
    manual.current.focus({ preventScroll: true });
    manual.current.closest("article").scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [status]);

  async function copy(event) {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(value);
      if (!button.isConnected) return;
      clearTimeout(timer.current);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("manual");
    }
  }

  const Icon = status === "copied" ? Check : Copy;
  return status === "manual" ? (
    <label className="contact-manual">
      Copy manually
      <input readOnly value={value} ref={manual} onFocus={event => event.target.select()} />
    </label>
  ) : (
    <button type="button" className="contact-pill" onClick={copy}>
      <Icon size={15} aria-hidden="true" />
      <span aria-live="polite">{status === "copied" ? "Copied!" : label}</span>
    </button>
  );
}

function spotlight(event) {
  if (event.pointerType === "touch") return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

export default function ContactCard({ contact, open, onToggle }) {
  const { id, name, icon: Icon, displayText, url, type, actionLabel } = contact;
  const external = url.startsWith("https:");
  const detailsId = `contact-${id}-details`;
  const card = useRef(null);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 680px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      card.current.scrollIntoView({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
    }, mobile && !reduced ? 690 : 0);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <article className="contact-card" ref={card} data-open={open} data-platform={id}
      onPointerMove={spotlight} style={{ "--brand": contact.brandColor }}>
      <button className="contact-toggle" type="button" aria-expanded={open}
        aria-controls={detailsId} onClick={event => onToggle(id, event.currentTarget)}>
        <span className="contact-logo"><Icon aria-hidden="true" size={28} /></span>
        <span className="contact-sign"><Plus aria-hidden="true" size={20} strokeWidth={1.4} /></span>
        <span className="contact-label">
          <strong>{name}</strong>
          <span>{contact.hint ?? displayText}</span>
        </span>
      </button>
      <div id={detailsId} className="contact-details" aria-hidden={!open} inert={open ? undefined : ""}>
        {type === "QR" ? (
          <ContactQRCode contact={contact} />
        ) : (
          <div className="contact-value">
            {displayText}
            {external && <small>{url}</small>}
          </div>
        )}
        <div className="contact-actions">
          {type === "text" && open && (
            <CopyAction label={contact.copyLabel} value={external ? url : displayText} />
          )}
          <a className="contact-pill contact-primary" href={url}
            target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
            {actionLabel}{external && <ArrowUpRight size={16} aria-hidden="true" />}
          </a>
        </div>
      </div>
    </article>
  );
}
