import { useState } from "react";
import { motion } from "motion/react";
import DetailFlipModal from "./DetailFlipModal";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";
import "./MyExperiences.css";
import { experienceGalleryData } from "../data/portfolioGalleryData";

const experiences = [
  {
    number: "01",
    image: "/images/experiences/experience-1.svg",
    title: "Experience Title 01",
    category: "Category",
    description: "Deskripsi pengalaman pertama belum ditambahkan. Tambahkan peran, konteks, dan hal yang Anda pelajari atau capai.",
    period: "Period not provided",
  },
  {
    number: "02",
    image: "/images/experiences/experience-2.svg",
    title: "Experience Title 02",
    category: "Category",
    description: "Deskripsi pengalaman kedua belum ditambahkan. Tambahkan peran, konteks, dan hal yang Anda pelajari atau capai.",
    period: "Period not provided",
  },
  {
    number: "03",
    image: "/images/experiences/experience-3.svg",
    title: "Experience Title 03",
    category: "Category",
    description: "Deskripsi pengalaman ketiga belum ditambahkan. Tambahkan peran, konteks, dan hal yang Anda pelajari atau capai.",
    period: "Period not provided",
  },
  {
    number: "04",
    image: "/images/experiences/experience-4.svg",
    title: "Experience Title 04",
    category: "Category",
    description: "Deskripsi pengalaman keempat belum ditambahkan. Tambahkan peran, konteks, dan hal yang Anda pelajari atau capai.",
    period: "Period not provided",
  },
];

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
              A collection of moments, projects, and milestones along the way.
            </p>
          </Reveal>
        </header>

        <div className="experiences-grid">
          {experiences.map((experience, index) => (
            <Reveal key={experience.number} as="article" className="experience-card" delay={index * 0.08} amount={0.12}>
              <TiltCard
                className="experience-card__trigger"
                type="button"
                onClick={() => setSelectedExperience({
                  ...experience,
                  number: `${experience.number} / 04`,
                  layoutId: `experience-${experience.number}`,
                  photos: experienceGalleryData[experience.number],
                })}
                aria-haspopup="dialog"
                aria-label={`View details for ${experience.number}: ${experience.title}`}
              >
                <motion.img layoutId={`experience-${experience.number}`} src={experience.image} alt="" loading="lazy" />
                <span className="experience-card__shade" aria-hidden="true" />
                <span className="experience-card__number" aria-hidden="true">{experience.number}</span>
                <span className="experience-card__front-info">
                  <span className="experience-card__category">{experience.category}</span>
                  <span className="experience-card__title">{experience.title}</span>
                </span>
                <span className="experience-card__view">View details <span aria-hidden="true">↗</span></span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
      <DetailFlipModal
        open={Boolean(selectedExperience)}
        item={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}

export default MyExperiences;
