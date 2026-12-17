import { useRef } from "react";
import { rings } from "../skills/skillsData";
import useFloatingPhysics from "./useFloatingPhysics";

const logos = rings.flat();

export default function FloatingIcons() {
  const layer = useRef(null);
  useFloatingPhysics(layer);

  return (
    <div className="welcome-orbit" ref={layer} aria-hidden="true">
      {logos.map(({ id, icon: Icon, brandColor }) => (
        <span key={id} data-tech={id} style={{ color: brandColor }}><Icon /></span>
      ))}
    </div>
  );
}
