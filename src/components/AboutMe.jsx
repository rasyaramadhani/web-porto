import {
  BookOpen,
  Braces,
  GraduationCap,
  UserRound,
} from "lucide-react";
import ProfilePhotoStack from "./ProfilePhotoStack";
import Reveal from "./motion/Reveal";

const personalInfo = [
  { label: "Name", value: "Rasya Ramadhani", icon: UserRound },
  { label: "Education", value: "Indramayu State Polytechnic", icon: GraduationCap },
  { label: "Major", value: "Informatics Engineering", icon: BookOpen },
  { label: "Current focus", value: "Full-stack development", icon: Braces },
];

function PersonalInfoCard() {
  return (
    <section className="info-card" aria-labelledby="personal-info-title">
      <h3 id="personal-info-title">Personal Information</h3>
      <dl className="info-list">
        {personalInfo.map(({ label, value, icon: Icon }) => (
          <div className="info-item" key={label}>
            <dt>
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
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
  return (
    <section id="about-me" className="about-section" aria-labelledby="about-heading">
      <div className="about-container">
        <Reveal className="section-header profile-layout" distance={0} amount={0.08}>
          <header className="profile-heading">
            <p className="about-label">About me</p>
            <h2 id="about-heading">Rasya Ramadhani</h2>
            <p>Informatics Engineering student at Indramayu State Polytechnic</p>
          </header>

          <div className="profile-visual">
            <ProfilePhotoStack />
          </div>

          <article className="profile-content">
            <h3>Web development</h3>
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
            <p className="profile-status">Open to learning &amp; collaboration</p>
          </article>
        </Reveal>

        <div className="details-grid">
          <PersonalInfoCard />
          <article className="journey-card">
            <p className="about-label">My journey</p>
            <h3>Reading technical English</h3>
            <p>
              In my English course, I kept notes on technical vocabulary and
              how to find the main idea in a text.
            </p>
            <p>
              My English Learning Timeline in the Projects section collects
              those notes and reflections from 16 classes.
            </p>
          </article>
        </div>

        <blockquote className="personal-statement">
          <p>
            “Learning every day, building with purpose, and growing through
            technology.”
          </p>
        </blockquote>
      </div>
    </section>
  );
}

export default AboutMe;
