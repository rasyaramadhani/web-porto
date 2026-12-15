import {
  BookOpen,
  Braces,
  GraduationCap,
  MapPin,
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
  { label: "Education", value: "Not provided", icon: GraduationCap },
  { label: "Major", value: "Informatics Engineering", icon: BookOpen },
  { label: "Current Focus", value: "Full-stack development", icon: Braces },
  { label: "Location", value: "Not provided", icon: MapPin },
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
          <h1 id="about-heading">Get to Know Me Better</h1>
          <p>
            A glimpse into my journey, interests, and the purpose behind the
            technology I create.
          </p>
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
            <p className="intro-label">Hello, I&apos;m</p>
            <h2>RASYA RAMADHANI</h2>
            <p className="profession">
              Informatics Engineering Student
              <span aria-hidden="true">|</span>
              Aspiring Web Developer
            </p>

            <div className="description">
              <p>
                Halo! Saya seorang mahasiswa Teknik Informatika yang memiliki
                ketertarikan besar terhadap teknologi, pemrograman, dan
                pengembangan website.
              </p>
              <p>
                Saat ini saya sedang memperdalam kemampuan dalam frontend
                development, backend development, database management, dan
                software engineering.
              </p>
              <p>
                Saya senang mempelajari hal baru, memecahkan masalah, serta
                membangun solusi digital yang bermanfaat melalui teknologi.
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
            <h2>Curious by nature. Driven by progress.</h2>
            <p>
              Perjalanan saya di dunia teknologi dimulai dari rasa penasaran
              tentang bagaimana aplikasi bekerja. Dari belajar dasar
              pemrograman hingga membangun antarmuka dan sistem, setiap tahap
              membantu saya memahami bahwa teknologi terbaik lahir dari
              kombinasi logika, kreativitas, dan kemauan untuk terus belajar.
            </p>
            <p>
              Saat ini, saya fokus membangun fondasi yang kuat melalui proyek
              nyata, eksplorasi teknologi baru, dan proses belajar yang konsisten.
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
