import { useEffect, useRef, useState } from "react";
import DetailFlipModal from "./DetailFlipModal";
import "./MyHobbies.css";
import hobbyPhoto from "../../i.JPEG";

const hobbies = [
  {
    name: "Futsal",
    image: "/images/hobbies/futsal.svg",
    description: "A fast-paced game built around quick passes, close control, and teamwork.",
  },
  {
    name: "Hiking",
    image: "/images/hobbies/hiking.svg",
    description: "A chance to slow down, enjoy the outdoors, and take in a new view.",
  },
  {
    name: "Traveling",
    image: "/images/hobbies/traveling.svg",
    description: "Exploring new places, local details, and different perspectives.",
  },
  {
    name: "Photography",
    image: hobbyPhoto,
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
  const sectionRef = useRef(null);
  const [selectedHobby, setSelectedHobby] = useState(null);

  useEffect(() => {
    const revealItems = sectionRef.current?.querySelectorAll("[data-hobby-reveal]");
    if (!revealItems?.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hobbies-section" aria-labelledby="hobbies-heading" ref={sectionRef}>
      <header className="hobbies-header">
        <p className="hobbies-eyebrow" data-hobby-reveal>PERSONAL INTERESTS</p>
        <h2 id="hobbies-heading" data-hobby-reveal>My Hobbies</h2>
        <p className="hobbies-subtitle" data-hobby-reveal>Things I love doing beyond coding and technology.</p>
      </header>

      <div className="hobbies-grid">
        {hobbies.map((hobby, index) => (
          <button
            className="hobby-card"
            key={hobby.name}
            data-hobby-reveal
            style={{ "--hobby-delay": `${index * 80}ms` }}
            type="button"
            onClick={() => setSelectedHobby({ ...hobby, title: hobby.name, number: `${String(index + 1).padStart(2, "0")} / 06`, imageAlt: `${hobby.name} placeholder illustration` })}
            aria-haspopup="dialog"
            aria-label={`View details about ${hobby.name}`}
          >
            <img src={hobby.image} alt="" loading="lazy" />
            <span className="hobby-card__shade" aria-hidden="true" />
            <span className="hobby-card__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className="hobby-card__title">{hobby.name}</span>
            <span className="hobby-card__hint">View details <span aria-hidden="true">↗</span></span>
          </button>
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
