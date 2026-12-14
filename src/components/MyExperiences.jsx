import { useEffect, useRef, useState } from "react";
import DetailFlipModal from "./DetailFlipModal";
import "./MyExperiences.css";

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
  const sectionRef = useRef(null);
  const [selectedExperience, setSelectedExperience] = useState(null);

  useEffect(() => {
    const revealItems = sectionRef.current?.querySelectorAll("[data-experience-reveal]");
    if (!revealItems?.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -35px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="experiences-section" id="experience" aria-labelledby="experiences-heading" ref={sectionRef}>
      <div className="experiences-container">
        <header className="experiences-header">
          <p className="experiences-eyebrow" data-experience-reveal>EXPERIENCE</p>
          <h2 id="experiences-heading" data-experience-reveal>My Experiences</h2>
          <p className="experiences-subtitle" data-experience-reveal>
            A collection of moments, projects, and milestones along the way.
          </p>
        </header>

        <div className="experiences-grid">
          {experiences.map((experience, index) => (
            <article
              className="experience-card"
              key={experience.number}
              data-experience-reveal
              style={{ "--experience-delay": `${index * 100}ms` }}
            >
              <button
                className="experience-card__trigger"
                type="button"
                onClick={() => setSelectedExperience({
                  ...experience,
                  number: `${experience.number} / 04`,
                  imageAlt: `Placeholder image for ${experience.title}`,
                })}
                aria-haspopup="dialog"
                aria-label={`View details for ${experience.number}: ${experience.title}`}
              >
                <img src={experience.image} alt="" loading="lazy" />
                <span className="experience-card__shade" aria-hidden="true" />
                <span className="experience-card__number" aria-hidden="true">{experience.number}</span>
                <span className="experience-card__front-info">
                  <span className="experience-card__category">{experience.category}</span>
                  <span className="experience-card__title">{experience.title}</span>
                </span>
                <span className="experience-card__view">View details <span aria-hidden="true">↗</span></span>
              </button>
            </article>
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
