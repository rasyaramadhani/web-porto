import { House, User, Briefcase, Sparkles, Folder, Mail } from "lucide-react";

export const links = [
  { label: "Home", id: "home", icon: House },
  { label: "About", id: "about-me", icon: User },
  { label: "Experience", id: "experience", icon: Briefcase },
  { label: "Skills", id: "skills", icon: Sparkles },
  { label: "Projects", id: "projects", icon: Folder },
  { label: "Contact", id: "contact", icon: Mail },
];

export const navbarConfig = {
  indicatorDuration: 750,
  shortDistanceDuration: 400,
  expandDuration: 650,
  collapseDuration: 650,
  reflectionDuration: 520,
  pressDuration: 150,
  minScrollDuration: 1000,
  mediumScrollDuration: 1250,
  maxScrollDuration: 1500,
  compactThreshold: 90,
  dragThreshold: 5,
  maxStretch: 8,
};

export const smoothstep = (t) => t * t * (3 - 2 * t);

