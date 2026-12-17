import { useState } from "react";
import { motion } from "motion/react";
import DetailFlipModal from "./DetailFlipModal";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";
import "./MyHobbies.css";
import { hobbyGalleryData } from "../data/portfolioGalleryData";

const hobbies = [
  {
    name: "Futsal",
    cover: hobbyGalleryData.Futsal[0],
    description: "A fast-paced game built around quick passes, close control, and teamwork.",
  },
  {
    name: "Hiking",
    cover: hobbyGalleryData.Hiking[0],
    description: "A chance to slow down, enjoy the outdoors, and take in a new view.",
  },
  {
    name: "Traveling",
    image: "/images/hobbies/traveling.svg",
    description: "Exploring new places, local details, and different perspectives.",
  },
  {
    name: "Photography",
    cover: hobbyGalleryData.Photography[0],
    description: "Framing light, color, and small moments worth remembering.",
  },
  {
    name: "Badminton",
    image: "/images/hobbies/badminton.svg",
    description: "Quick footwork, focused rallies, and precise timing.",
  },
  {
    name: "Running",
    image: "/images/hobbies/running.svg",
    description: "Finding a steady rhythm and enjoying the movement, one step at a time.",
  },
];

function MyHobbies() {
  const [selectedHobby, setSelectedHobby] = useState(null);

  return (
    <section className="hobbies-section" aria-labelledby="hobbies-heading">
      <header className="hobbies-header">
        <Reveal><p className="hobbies-eyebrow">PERSONAL INTERESTS</p></Reveal>
        <Reveal delay={0.08}><h2 id="hobbies-heading">My Hobbies</h2></Reveal>
        <Reveal delay={0.16}><p className="hobbies-subtitle">Things I love doing beyond coding and technology.</p></Reveal>
      </header>

      <div className="hobbies-grid">
        {hobbies.map((hobby, index) => (
          <Reveal key={hobby.name} delay={index * 0.07} distance={24} amount={0.12}>
            <TiltCard
              className={hobby.cover ? "hobby-card hobby-card--photo" : "hobby-card"}
              type="button"
              onClick={() => setSelectedHobby({
                ...hobby,
                title: hobby.name,
                number: `${String(index + 1).padStart(2, "0")} / 06`,
                layoutId: `hobby-${hobby.name}`,
                photos: hobbyGalleryData[hobby.name],
              })}
              aria-haspopup="dialog"
              aria-label={`View details about ${hobby.name}`}
            >
              <motion.img
                layoutId={`hobby-${hobby.name}`}
                src={hobby.cover?.image ?? hobby.image}
                style={{ objectPosition: hobby.cover?.objectPosition }}
                alt={hobby.cover?.alt ?? ""}
                loading="lazy"
                decoding="async"
              />
              <span className="hobby-card__shade" aria-hidden="true" />
              <span className="hobby-card__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="hobby-card__title">{hobby.name}</span>
              <span className="hobby-card__hint">View details <span aria-hidden="true">↗</span></span>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <DetailFlipModal
        open={Boolean(selectedHobby)}
        item={selectedHobby}
        onClose={() => setSelectedHobby(null)}
      />
    </section>
  );
}

export default MyHobbies;
