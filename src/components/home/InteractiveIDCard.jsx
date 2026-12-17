import { useState } from "react";
import { RotateCw } from "lucide-react";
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

export default function InteractiveIDCard() {
  const [back, setBack] = useState(false);
  const reduced = useReducedMotion();

  function tilt(event) {
    if (back || reduced || event.pointerType === "touch") return;
    const button = event.currentTarget;
    const bounds = button.parentElement.getBoundingClientRect();
    const x = fraction((event.clientX - bounds.left) / bounds.width);
    const y = fraction((event.clientY - bounds.top) / bounds.height);
    button.style.setProperty("--pitch", `${(0.5 - y) * 20}deg`);
    button.style.setProperty("--yaw", `${(x - 0.5) * 22}deg`);
    button.style.setProperty("--shine-x", `${x * 100}%`);
    button.style.setProperty("--shine-y", `${y * 100}%`);
    button.style.setProperty("--shade-x", `${(0.5 - x) * 36}px`);
  }

  function reset(event) {
    for (const property of ["--pitch", "--yaw", "--shine-x", "--shine-y", "--shade-x"]) {
      event.currentTarget.style.removeProperty(property);
    }
  }

  return (
    <div className="pass-art" onKeyDown={event => { if (event.key === "Escape") setBack(false); }}>
      <Lanyard />
      <button className="pass-button" type="button" aria-pressed={back}
        aria-label="Flip Rasya Ramadhani’s student pass to view the GitHub QR code"
        onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}
        onClick={event => { reset(event); setBack(value => !value); }}>
        <span className="pass-tilt">
          <span className="pass-turn">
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
      <button type="button" className="pass-tip" lang="id" onClick={() => setBack(value => !value)}>
        <RotateCw size={15} aria-hidden="true" />{back ? "Kembali ke foto" : "Balik kartu"}
      </button>
    </div>
  );
}
