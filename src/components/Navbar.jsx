import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Magnetic from "./motion/Magnetic";
import "./Navbar.css";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about-me" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

function Navbar({ children }) {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [availableTargets, setAvailableTargets] = useState({});
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const availableSections = navigation
      .filter(({ id }) => id !== "home")
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    setAvailableTargets(
      Object.fromEntries(navigation.map(({ id }) => [id, Boolean(document.getElementById(id))])),
    );

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      // Anchor jumps can cross multiple sections in a single frame.
      const marker = Math.max(96, window.innerHeight * 0.3);
      const current = availableSections.findLast((section) => section.getBoundingClientRect().top <= marker);
      // Home and About share the same start position in main.
      const atHome = current?.id === "about-me" &&
        current.getBoundingClientRect().top >= -1 && window.location.hash !== "#about-me";
      setActiveSection(atHome ? "home" : current?.id ?? "home");
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", handleScroll);

    return () => {
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`site-navbar${isScrolled ? " site-navbar--scrolled" : ""}`}>
      <motion.div className="site-navbar__progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="site-navbar__inner">
        <Magnetic as="a" className="site-navbar__brand" href="#home" onClick={closeMenu} aria-label="Rasya, Home" strength={7}>
          RASYA<span>.</span>
        </Magnetic>

        {children}
        <button
          className={`site-navbar__toggle${menuOpen ? " site-navbar__toggle--open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`site-navbar__nav${menuOpen ? " site-navbar__nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <ul className="site-navbar__links">
            {navigation.map(({ label, id }) => {
              const targetExists = Boolean(availableTargets[id]);
              const isActive = activeSection === id;

              return (
                <li key={id}>
                  {targetExists ? (
                    <a
                      className={`site-navbar__link${isActive ? " site-navbar__link--active" : ""}`}
                      href={`#${id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={closeMenu}
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="site-navbar__link site-navbar__link--unavailable" aria-disabled="true" title={`${label} section belum tersedia`}>
                      {label}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
