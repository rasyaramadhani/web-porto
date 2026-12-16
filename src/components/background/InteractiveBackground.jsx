import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { createConstellation } from "./constellation";
import "./InteractiveBackground.css";

export function BackgroundToggle({ paused, onToggle }) {
  const label = paused ? "Play background" : "Pause background";
  return (
    <button className="background-toggle" type="button" aria-label={label} onClick={onToggle}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      <span aria-hidden="true">{label}</span>
    </button>
  );
}

export default function InteractiveBackground({ paused }) {
  const layer = useRef(null);
  const canvas = useRef(null);
  const spotlight = useRef(null);
  const controller = useRef(null);

  useEffect(() => {
    const scene = createConstellation(layer.current, canvas.current, spotlight.current);
    controller.current = scene;
    return () => scene.destroy();
  }, []);

  useEffect(() => {
    controller.current.setPaused(paused);
  }, [paused]);

  return (
    <div className="portfolio-sky" ref={layer} aria-hidden="true">
      <div className="portfolio-aurora" />
      <canvas ref={canvas} />
      <div ref={spotlight} className="portfolio-light" />
    </div>
  );
}
