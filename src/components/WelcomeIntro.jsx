import { useEffect, useState } from "react";
import "./WelcomeIntro.css";

const INTRO_DURATION = 3600;
const EXIT_DURATION = 650;

function WelcomeIntro({ onComplete }) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(
      () => setIsLeaving(true),
      reducedMotion ? 100 : INTRO_DURATION,
    );
    return () => window.clearTimeout(exitTimer);
  }, []);

  useEffect(() => {
    if (!isLeaving) return undefined;
    const completeTimer = window.setTimeout(onComplete, EXIT_DURATION);
    return () => window.clearTimeout(completeTimer);
  }, [isLeaving, onComplete]);

  return (
    <section
      className={`welcome-intro${isLeaving ? " welcome-intro--leaving" : ""}`}
      aria-label="Welcome to my portfolio"
      aria-live="polite"
    >
      <div className="welcome-intro__glow welcome-intro__glow--burgundy" aria-hidden="true" />
      <div className="welcome-intro__glow welcome-intro__glow--champagne" aria-hidden="true" />

      <div className="welcome-intro__content">
        <p className="welcome-intro__eyebrow">WELCOME TO MY PORTFOLIO</p>
        <h1 className="welcome-intro__name">RASYA</h1>
        <p className="welcome-intro__role">
          <span>INFORMATICS ENGINEERING STUDENT</span>
          <span>INDRAMAYU STATE POLYTECHNIC</span>
        </p>
        <p className="welcome-intro__tagline">Building ideas into digital experiences.</p>
      </div>

      <div className="welcome-intro__footer">
        <div className="welcome-intro__progress" role="progressbar" aria-label="Intro progress" aria-valuemin="0" aria-valuemax="100">
          <span />
        </div>
        <button className="welcome-intro__skip" type="button" onClick={() => setIsLeaving(true)}>
          Skip Intro <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}

export default WelcomeIntro;
