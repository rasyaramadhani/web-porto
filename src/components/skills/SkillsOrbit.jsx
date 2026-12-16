import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import useCardTilt from "../motion/useCardTilt";
import Magnetic from "../motion/Magnetic";
import { Pause, Play } from "lucide-react";
import { rings } from "./skillsData";

const particles = Array.from({ length: 16 }, (_, i) => (
  <i key={i} style={{
    left: 5 + (i * 37) % 90 + "%",
    top: 8 + (i * 53) % 84 + "%",
    width: 1 + i % 3,
    animationDelay: -i * 1.7 + "s",
  }} />
));

export default function SkillsOrbit({ active, selected, setHover, setFocus, onSelect }) {
  const orbit = useRef(null);
  const visible = useInView(orbit);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [pointer, setPointer] = useState(null);
  const [keyboard, setKeyboard] = useState(null);
  const tip = pointer ?? keyboard;
  const stopped = paused || !visible || !!tip || !!selected;
  const { motionProps } = useCardTilt({ maxTilt: 10, maxLift: 0 });

  function trackPointer(event) {
    if (selected || event.pointerType === "touch" ||
      !window.matchMedia("(min-width: 721px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    motionProps.onPointerMove(event);
  }

  function locate(button, tool) {
    const box = orbit.current.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    return {
      name: tool.name,
      left: ((rect.left + rect.width / 2 - box.left) / box.width) * 100 + "%",
      below: rect.top < 125,
      top: (((rect.top < 125 ? rect.bottom : rect.top) - box.top) / box.width) * 100 + "cqi",
    };
  }

  return (
    <div className="skills-orbit" ref={orbit} data-paused={stopped}>
      <div className="skills-stage" onPointerMove={trackPointer} onPointerLeave={motionProps.onPointerLeave}>
        <motion.div className="skills-sky" style={motionProps.style}>
          <div className="skills-stars" aria-hidden="true">{particles}</div>
          <div className="skills-core" aria-hidden="true">RR</div>
          {rings.map((tools, index) => (
            <div className="skills-ring" key={index}>
              {tools.map((tool, i) => {
                const angle = (i / tools.length - (index ? 0.25 : 0.16)) * Math.PI * 2;
                const highlighted = active === tool || active?.tools?.includes(tool);
                return (
                  <div className="skills-node" key={tool.id} style={{
                    left: 50 + 50 * Math.cos(angle) + "%",
                    top: 50 + 50 * Math.sin(angle) + "%",
                  }}>
                    <button type="button" aria-label={tool.name} aria-haspopup="dialog"
                      aria-description={tool.shortDescription}
                      data-state={highlighted ? "active" : active ? "dim" : undefined}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "touch") return;
                        setPointer(locate(event.currentTarget, tool));
                        setHover(tool);
                      }}
                      onPointerLeave={() => { setPointer(null); setHover(null); }}
                      onFocus={(event) => {
                        if (!event.currentTarget.matches(":focus-visible")) return;
                        setKeyboard(locate(event.currentTarget, tool));
                        setFocus(tool);
                      }}
                      onBlur={() => { setKeyboard(null); setFocus(null); }}
                      onKeyDown={(event) => { if (event.key === "Escape") setKeyboard(null); }}
                      onClick={(event) => onSelect(tool, event.currentTarget, "orbit")}>
                      <Magnetic as="span" className="skills-magnet" strength={5.5}>
                        <tool.icon color={tool.brandColor} aria-hidden="true" />
                      </Magnetic>
                      {selected?.tool === tool && selected.source === "orbit" &&
                        <span className="skills-ripple" aria-hidden="true" />}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>
      </div>
      {tip && !selected && (
        <span className="skills-tip" aria-hidden="true" data-below={tip.below}
          style={{ "--left": tip.left, top: tip.top }}>
          {tip.name}
        </span>
      )}
      {!reduced && (
        <button type="button" className="skills-toggle" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? "Play orbit" : "Pause orbit"}
        </button>
      )}
    </div>
  );
}
