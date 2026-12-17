import { useRef, useState } from "react";
import useCardPhysics from "./useCardPhysics";
import useCardDrag from "./useCardDrag";
import SwivelHook, { SwivelConnector } from "./SwivelHook";
import { useReducedMotion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { contacts } from "../../data/contactData";
import Lanyard from "./Lanyard";
import "./InteractiveIDCard.css";

const github = contacts.find(contact => contact.id === "github");
const fraction = value => Math.min(1, Math.max(0, value));

function PassHeading({ children }) {
  return (
    <>
      <span className="pass-slot" />
      <span className="pass-heading"><b>RR.</b>{children}</span>
    </>
  );
}

export default function InteractiveIDCard({ ready }) {
  const [back, setBack] = useState(false);
  const reduced = useReducedMotion();

  const art = useRef(null);
  const buttonRef = useRef(null);
  const physics = useCardPhysics(art, ready, reduced);
  const drag = useCardDrag(physics, reset);

  function tilt(event) {
    if (drag.hold.current) return drag.handlers.onPointerMove(event);
    if (back || reduced || event.pointerType === "touch") return;
    const button = event.currentTarget;
    const bounds = art.current.getBoundingClientRect();
    const x = fraction((event.clientX - bounds.left) / bounds.width);
    const y = fraction((event.clientY - bounds.top) / bounds.height);
    button.style.setProperty("--pitch", `${(0.5 - y) * 20}deg`);
    button.style.setProperty("--yaw", `${(x - 0.5) * 22}deg`);
    button.style.setProperty("--shine-x", `${x * 100}%`);
    button.style.setProperty("--shine-y", `${y * 100}%`);
    button.style.setProperty("--shade-x", `${(0.5 - x) * 36}px`);
  }

  function reset() {
    for (const property of ["--pitch", "--yaw", "--shine-x", "--shine-y", "--shade-x"]) {
      buttonRef.current.style.removeProperty(property);
    }
  }

  return (
    <div className="pass-art" ref={art} onKeyDown={event => { if (event.key === "Escape") setBack(false); }}>
      <Lanyard handlers={drag.handlers} />
      <div className="pass-rig">
        <SwivelConnector />
        <button ref={buttonRef} className="pass-button" {...drag.handlers} type="button" aria-pressed={back}
          aria-label="Flip Rasya Ramadhani’s student pass to view the GitHub QR code"
          onPointerMove={tilt} onPointerLeave={reset}
          onClick={event => {
            if (drag.blockClick.current && event.detail !== 0) return;
            reset();
            setBack(value => !value);
          }}>
          <span className="pass-tilt">
            <span className="pass-turn">
              <SwivelHook />
              <span className="pass-face pass-front" aria-hidden={back}>
                <PassHeading>Portfolio Pass</PassHeading>
                <span className="pass-portrait">
                  <img src="/images/portfolio/photo-1.jpg" alt="Rasya Ramadhani" fetchpriority="high" />
                </span>
                <span className="pass-bio" lang="id">
                  <strong>Rasya Ramadhani</strong>
                  <span>D3 Teknik Informatika</span>
                  <span>Politeknik Negeri Indramayu</span>
                </span>
                <span className="pass-base"><span aria-hidden="true" />Student</span>
              </span>
              <span className="pass-face pass-back" aria-hidden={!back}>
                <PassHeading>Developer Profile</PassHeading>
                <QRCodeSVG value={github.url} size={220} marginSize={4} level="M" title="GitHub QR" />
                <strong>GitHub</strong>
                <span>@{github.displayText}</span>
                <span className="pass-fine" lang="id">Pindai untuk melihat proyek saya</span>
              </span>
            </span>
          </span>
        </button>
      </div>
      <button className="pass-tip" type="button" onClick={() => setBack(value => !value)}>
        Drag to play · <span className="pass-click">Click</span><span className="pass-tap">Tap</span> to flip
      </button>
    </div>
  );
}
