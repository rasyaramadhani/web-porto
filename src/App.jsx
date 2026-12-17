import HomeSection from "./components/home/HomeSection";
import MyExperiences from "./components/MyExperiences";
import MyHobbies from "./components/MyHobbies";
import AboutMe from "./components/AboutMe";
import { useEffect, useRef, useState } from "react";
import { LayoutGroup } from "motion/react";
import WelcomeIntro from "./components/WelcomeIntro";
import Navbar from "./components/Navbar";
import InteractiveBackground, { BackgroundToggle } from "./components/background/InteractiveBackground";
import SkillsSection from "./components/skills/SkillsSection";
import ProjectsExplorer from "./components/projects/ProjectsExplorer";
import ContactSection from "./components/contact/ContactSection";

const INTRO_SESSION_KEY = "rasya-portfolio-intro-seen";

function App() {
  const navigation = useRef(null);
  const [paused, setPaused] = useState(() => {
    try {
      return localStorage.getItem("rasya-background-paused") === "true";
    } catch {
      return false;
    }
  });

  function toggleBackground() {
    setPaused(!paused);
    try {
      localStorage.setItem("rasya-background-paused", String(!paused));
    } catch {
      // The control still works when storage is unavailable.
    }
  }

  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!showIntro) return;

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // The intro still works if browser storage is unavailable.
    }
  }, [showIntro]);

  return (
    <LayoutGroup>
      {showIntro && <WelcomeIntro onComplete={() => setShowIntro(false)} />}
      {!showIntro && <InteractiveBackground paused={paused} />}
      <Navbar navigationRef={navigation}>
        {!showIntro && <BackgroundToggle paused={paused} onToggle={toggleBackground} />}
      </Navbar>
      <main className={showIntro ? "portfolio-main portfolio-main--waiting" : "portfolio-main portfolio-main--visible"}>
        <HomeSection ready={!showIntro} navigate={id => navigation.current(id)} />
        <AboutMe />
        <MyExperiences />
        <MyHobbies />
        <SkillsSection />
        <ProjectsExplorer />
        <ContactSection />
      </main>
    </LayoutGroup>
  );
}

export default App;
