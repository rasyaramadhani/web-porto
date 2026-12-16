import { useState } from "react";
import Reveal from "../motion/Reveal";
import SkillsOrbit from "./SkillsOrbit";
import SkillsBento from "./SkillsBento";
import SkillDetails from "./SkillDetails";
import "./Skills.css";

export default function SkillsSection() {
  const [hover, setHover] = useState(null);
  const [focus, setFocus] = useState(null);
  const [selected, setSelected] = useState(null);
  const active = selected?.tool ?? hover ?? focus;
  function onSelect(tool, opener, source) {
    if (!selected) setSelected({ tool, opener, source });
  }
  const interaction = { active, setHover, setFocus, onSelect, selected };

  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <Reveal as="header" className="skills-header">
        <p>MY TECH STACK</p>
        <h2 id="skills-title">Skills &amp; Technologies</h2>
        <p>Exploring the tools and technologies that help me turn ideas into digital experiences.</p>
      </Reveal>
      <div className="skills-layout">
        <SkillsOrbit {...interaction} />
        <SkillsBento {...interaction} />
      </div>
      {selected && <SkillDetails {...selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
