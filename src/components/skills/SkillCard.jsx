import { motion } from "motion/react";
import Reveal from "../motion/Reveal";
import useCardTilt from "../motion/useCardTilt";

export default function SkillCard({ category, index, active, selected, setHover, setFocus, onSelect }) {
  const { motionProps } = useCardTilt({ maxTilt: 9, maxLift: 4 });
  const highlighted = active === category || category.tools.includes(active);

  function trackPointer(event) {
    if (event.pointerType === "touch" || !window.matchMedia("(min-width: 721px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", event.clientX - rect.left + "px");
    card.style.setProperty("--y", event.clientY - rect.top + "px");
    motionProps.onPointerMove(event);
  }

  return (
    <Reveal className="skill-cell" delay={index * 0.09}>
      <motion.article {...motionProps} className="skill-card" data-active={highlighted}
        onPointerEnter={(event) => { if (event.pointerType !== "touch") setHover(category); }}
        onPointerMove={trackPointer}
        onPointerLeave={() => { setHover(null); motionProps.onPointerLeave(); }}>
        <category.icon size={22} strokeWidth={1.6} aria-hidden="true" />
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <div className="skill-tools">
          {category.tools.map((tool) => (
            <button type="button" key={tool.id} data-active={active === tool}
              aria-description={tool.shortDescription}
              aria-haspopup="dialog" onClick={(event) => onSelect(tool, event.currentTarget, "bento")}
              onFocus={() => setFocus(tool)} onBlur={() => setFocus(null)}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setHover(tool); }}
              onPointerLeave={(event) => { if (event.pointerType !== "touch") setHover(category); }}>
              <span className="skill-tool-icon">
                <tool.icon color={tool.brandColor} aria-hidden="true" />
                {selected?.tool === tool && selected.source === "bento" &&
                  <span className="skills-ripple" aria-hidden="true" />}
              </span>
              {tool.name}
            </button>
          ))}
        </div>
      </motion.article>
    </Reveal>
  );
}
