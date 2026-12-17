import {
  BookOpen,
  Braces,
  GraduationCap,
  Sparkles,
  UserRound,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import ProfilePhotoStack from "./ProfilePhotoStack";
import MyHobbies from "./MyHobbies";
import Reveal from "./motion/Reveal";

const personalInfo = [
  { label: "Name", value: "RASYA RAMADHANI", icon: UserRound },
  { label: "Education", value: "Indramayu State Polytechnic", icon: GraduationCap },
  { label: "Major", value: "Informatics Engineering", icon: BookOpen },
  { label: "Current Focus", value: "Full-stack development", icon: Braces },
];

function SectionEyebrow({ children }) {
  return (
    <p className="section-eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function PersonalInfoCard() {
  return (
    <section className="info-card" aria-labelledby="personal-info-title">
      <div className="card-heading">
        <p className="card-kicker">Profile details</p>
        <h3 id="personal-info-title">Personal Information</h3>
      </div>

      <dl className="info-list">
        {personalInfo.map(({ label, value, icon: Icon }) => (
          <div className="info-item" key={label}>
            <dt>
              <span className="info-icon">
                <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              </span>
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function AboutMe() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const ambientY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 42]);
  const ambientYReverse = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -30]);

  return (
    <section id="about-me" className="about-section" aria-labelledby="about-heading" ref={sectionRef}>
      <motion.div className="ambient ambient-one" style={{ y: ambientY }} aria-hidden="true" />
      <motion.div className="ambient ambient-two" style={{ y: ambientYReverse }} aria-hidden="true" />

      <div className="about-container">
        <Reveal as="header" className="section-header" distance={24}>
          <SectionEyebrow>ABOUT ME</SectionEyebrow>
          <h1 id="about-heading">Rasya Ramadhani</h1>
          <p>Informatics Engineering student at Indramayu State Polytechnic</p>
        </Reveal>

        <div className="profile-layout">
          <Reveal className="profile-visual" delay={0.08} distance={28}>
            <div className="profile-frame">
              <ProfilePhotoStack />
            </div>
            <div className="profile-status">
              <span aria-hidden="true" />
              Open to learning &amp; collaboration
            </div>
          </Reveal>

          <Reveal as="article" className="profile-content" delay={0.16} distance={28}>
            <p className="intro-label">What I’m learning</p>
            <h2>Web development</h2>
            <div className="description">
              <p>
                I’m learning how a website works from the interface you see
                to the database that stores its information.
              </p>
              <p>
                My current focus is full-stack development. I’m studying how
                frontend code communicates with a backend and how to organize
                the data an application needs.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="details-grid">
          <Reveal amount={0.2}>
            <PersonalInfoCard />
          </Reveal>

          <Reveal as="article" className="journey-card" delay={0.08} amount={0.2}>
            <SectionEyebrow>MY JOURNEY</SectionEyebrow>
            <h2>Reading technical English</h2>
            <p>
              In my English course, I kept notes on technical vocabulary and
              how to find the main idea in a text.
            </p>
            <p>
              My English Learning Timeline in the Projects section collects
              those notes and reflections from 16 classes.
            </p>
          </Reveal>
        </div>

        <MyHobbies />

        <Reveal as="blockquote" className="personal-statement" distance={14}>
          <Sparkles size={24} strokeWidth={1.7} aria-hidden="true" />
          <p>
            “Learning every day, building with purpose, and growing through
            technology.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutMe;
