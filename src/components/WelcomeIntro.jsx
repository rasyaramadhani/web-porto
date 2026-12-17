import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import FloatingIcons from "./intro/FloatingIcons";
import "./WelcomeIntro.css";

const duration = 3800;
const fade = 400;

export default function WelcomeIntro({ onComplete }) {
  const reduced = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }
    const timer = leaving
      ? setTimeout(onComplete, fade)
      : setTimeout(() => setLeaving(true), duration - fade);
    return () => clearTimeout(timer);
  }, [leaving, onComplete, reduced]);

  return (
    <section className="welcome-intro" aria-label="Welcome" data-leaving={leaving}
      style={{ "--intro-duration": duration + "ms", "--intro-fade": fade + "ms" }}>
      {!reduced && <FloatingIcons />}
      <div className="welcome-greeting">
        <p>RASYA RAMADHANI</p>
        <strong>Welcome</strong>
        <div className="welcome-intro__progress" aria-hidden="true"><span /></div>
      </div>
      <button type="button" className="welcome-intro__skip" onClick={() => setLeaving(true)}>
        Skip Intro <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
