import { useState } from "react";
import DetailFlipModal from "./DetailFlipModal";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";
import "./MyExperiences.css";
import { BookOpen, MessageSquare, Languages, NotebookPen } from "lucide-react";
import { learningSessions } from "./projects/projectsData";

const experiences = [
  { session: 2, title: "Sentence structure", icon: NotebookPen },
  { session: 6, title: "Reading technical texts", icon: BookOpen },
  { session: 11, title: "Technical vocabulary", icon: Languages },
  { session: 12, title: "Speaking and writing", icon: MessageSquare },
].map(({ session, ...entry }, index) => ({
  ...entry,
  lesson: learningSessions.find(item => item.number === session),
  number: String(index + 1).padStart(2, "0"),
}));

function MyExperiences() {
  const [selectedExperience, setSelectedExperience] = useState(null);

  return (
    <section className="experiences-section" id="experience" aria-labelledby="experiences-heading">
      <div className="experiences-container">
        <header className="experiences-header">
          <Reveal><p className="experiences-eyebrow">EXPERIENCE</p></Reveal>
          <Reveal delay={0.08}><h2 id="experiences-heading">My Experiences</h2></Reveal>
          <Reveal delay={0.16}>
            <p className="experiences-subtitle">
              What I learned in my English for IT classes at Indramayu State Polytechnic.
            </p>
          </Reveal>
        </header>

        <div className="experiences-grid">
          {experiences.map((experience, index) => (
            <Reveal key={experience.number} as="article" className="experience-card" delay={index * 0.08} amount={0.12}>
              <TiltCard
                className="experience-card__trigger"
                type="button"
                onClick={() => setSelectedExperience(experience)}
                aria-haspopup="dialog"
                aria-label={`View details for ${experience.number}: ${experience.title}`}
              >
                <experience.icon className="experience-mark" size={52} strokeWidth={1.2} aria-hidden="true" />
                <span className="experience-card__shade" aria-hidden="true" />
                <span className="experience-card__number" aria-hidden="true">{experience.number}</span>
                <span className="experience-card__front-info">
                  <span className="experience-card__category">{experience.lesson.category}</span>
                  <span className="experience-card__title">{experience.title}</span>
                </span>
                <span className="experience-card__view">View details <span aria-hidden="true">↗</span></span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
      {selectedExperience && <DetailFlipModal
        open={Boolean(selectedExperience)}
        item={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      >
        <div className="experience-notes" tabIndex={0}>
          <h2 id="detail-modal-title">{selectedExperience.title}</h2>
          <p lang="id">{selectedExperience.lesson.summary}</p>
          <p lang="id">{selectedExperience.lesson.notes}</p>
        </div>
      </DetailFlipModal>}
    </section>
  );
}

export default MyExperiences;
