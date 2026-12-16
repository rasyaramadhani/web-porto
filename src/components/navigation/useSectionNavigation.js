import { useLayoutEffect, useRef, useState } from "react";
import { links, navbarConfig as config, smoothstep } from "./navbarConfig";

const scrollKeys = ["PageUp", "PageDown", "ArrowUp", "ArrowDown", "Home", "End", " ", "Escape"];

function scrollDuration(distance, range) {
  if (distance < window.innerHeight * 1.4) return config.minScrollDuration;
  if (distance >= range * .88) return config.maxScrollDuration;
  return config.mediumScrollDuration;
}

export default function useSectionNavigation(header, reduced) {
  const [enabled, setEnabled] = useState([]);
  const [section, setSection] = useState("home");
  const [target, setTarget] = useState(null);
  const [compact, setCompact] = useState(false);
  const positions = useRef([]);
  const animation = useRef(null);

  function stop() {
    if (!animation.current) return;
    cancelAnimationFrame(animation.current.frame);
    animation.current = null;
    setTarget(null);
  }

  useLayoutEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean);
    setEnabled(sections.map((element) => element.id));

    // Cache document coordinates so scrolling never measures every section per frame.
    let current, collapsed;
    function spy() {
      const y = window.scrollY;
      const nextCompact = y > config.compactThreshold - (collapsed ? 12 : 0);
      if (collapsed !== nextCompact) {
        collapsed = nextCompact;
        setCompact(collapsed);
      }
      const marker = y + Math.max(150, window.innerHeight * .34);
      const visible = positions.current.findLast((item) => item.top <= marker);
      const id = y < 55 ? "home" : visible?.id ?? "home";
      if (id !== current) {
        current = id;
        setSection(id);
      }
    }

    function measure() {
      positions.current = sections.map((element) => ({
        id: element.id,
        top: element.getBoundingClientRect().top + window.scrollY,
      }));
      spy();
    }

    function interrupt(event) {
      if (event.type === "keydown" && !scrollKeys.includes(event.key)) return;
      // Hold the current highlight between pressing another link and its click.
      // Otherwise scroll spy would briefly show the section being crossed.
      if (animation.current && (event.type === "pointerdown" || event.type === "touchstart") &&
          event.target.closest?.("#primary-navigation a[data-id]") &&
          !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
          (event.type === "touchstart" || (event.isPrimary && event.button === 0))) {
        cancelAnimationFrame(animation.current.frame);
        return;
      }
      stop();
    }

    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    window.addEventListener("scroll", spy, options);
    window.addEventListener("resize", measure, options);
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "hashchange"]) {
      window.addEventListener(type, interrupt, { ...options, capture: true });
    }
    const observer = new ResizeObserver(measure);
    sections.forEach((element) => observer.observe(element));
    measure();
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(animation.current?.frame);
      animation.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (reduced && animation.current) {
      const { destination } = animation.current;
      stop();
      window.scrollTo({ top: destination, behavior: "instant" });
    }
  }, [reduced]);

  function navigate(id) {
    const element = document.getElementById(id);
    if (!element || !enabled.includes(id)) return;
    stop();
    const from = window.scrollY;
    const range = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    // Home and About share the same start. Align the About heading with the glass.
    const anchor = id === "about-me" ? element.querySelector(".section-header") : element;
    const offset = header.current.offsetHeight;
    const top = anchor.getBoundingClientRect().top + from - offset;
    const destination = id === "home" ? 0 : Math.min(range, Math.max(0, top));
    const distance = Math.abs(destination - from);
    const duration = scrollDuration(distance, range);
    if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);

    if (reduced || distance < 2) {
      window.scrollTo({ top: destination, behavior: "instant" });
      setSection(id);
      return;
    }

    setTarget(id);
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      window.scrollTo({ top: from + (destination - from) * smoothstep(t), behavior: "instant" });
      if (t < 1) {
        animation.current.frame = requestAnimationFrame(step);
      } else {
        animation.current = null;
        setTarget(null);
      }
    }
    animation.current = { destination, frame: requestAnimationFrame(step) };
  }

  return { active: target ?? section, enabled, compact, navigate, stop };
}
