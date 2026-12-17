import { useImperativeHandle, useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Magnetic from "./motion/Magnetic";
import { links, navbarConfig as config } from "./navigation/navbarConfig";
import useSectionNavigation from "./navigation/useSectionNavigation";
import useLiquidIndicator from "./navigation/useLiquidIndicator";
import "./Navbar.css";

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribeMotionPreference(update) {
  motionPreference.addEventListener("change", update);
  return () => motionPreference.removeEventListener("change", update);
}

const timing = {
  "--nav-expand": config.expandDuration + "ms",
  "--nav-collapse": config.collapseDuration + "ms",
  "--nav-reflection": config.reflectionDuration + "ms",
  "--nav-press": config.pressDuration + "ms",
};

function LiquidMenu({ enabled, active, navigate, stop, reduced }) {
  const { nav, glass, preview, click, handlers } = useLiquidIndicator(active, navigate, stop, reduced);
  return (
    <nav ref={nav} className="site-navbar__nav" id="primary-navigation"
      aria-label="Primary navigation" data-dragging={!!preview} {...handlers}>
      <span className="site-navbar__glass" ref={glass} aria-hidden="true" />
      {links.map(({ id, label, icon: Icon }) => {
        const content = <><Icon size={19} aria-hidden="true" /><span>{label}</span></>;
        return enabled.includes(id) ? (
          <a key={id} className="site-navbar__link" href={`#${id}`} data-id={id}
            aria-current={active === id ? "location" : undefined}
            data-highlight={(preview ?? active) === id}
            draggable={false} onClick={click}>
            {content}
          </a>
        ) : (
          <span key={id} className="site-navbar__link" role="link" aria-disabled="true"
            title={`${label} section unavailable`}>
            {content}
          </span>
        );
      })}
    </nav>
  );
}

export default function Navbar({ children, navigationRef }) {
  const header = useRef(null);
  const reduced = useSyncExternalStore(subscribeMotionPreference, () => motionPreference.matches);
  const navigation = useSectionNavigation(header, reduced);
  useImperativeHandle(navigationRef, () => navigation.navigate, [navigation.navigate]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  function goHome(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigation.navigate("home");
  }

  return (
    <header ref={header} className="site-navbar" data-compact={navigation.compact} style={timing}>
      <motion.div className="site-navbar__progress" style={{ scaleX: reduced ? scrollYProgress : progress }} aria-hidden="true" />
      <div className="site-navbar__inner">
        <Magnetic as="a" className="site-navbar__brand" href="#home" onClick={goHome}
          aria-label="Rasya, Home" aria-hidden={navigation.compact} tabIndex={navigation.compact ? -1 : 0} strength={7}>
          RASYA<span>.</span>
        </Magnetic>
        {children}
        {navigation.enabled.length > 0 && <LiquidMenu {...navigation} reduced={reduced} />}
      </div>
    </header>
  );
}
