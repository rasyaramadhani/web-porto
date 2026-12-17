import { ArrowDown, ArrowUpRight } from "lucide-react";
import InteractiveIDCard from "./InteractiveIDCard";
import RotatingText from "./RotatingText";
import "./HomeSection.css";

export default function HomeSection({ ready, navigate }) {
  function follow(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    navigate(event.currentTarget.hash.slice(1));
  }

  return (
    <section id="home" className="home-hero" aria-labelledby="home-title" data-ready={ready}>
      <div className="home-stage">
        <div className="home-copy">
          <p className="home-greeting">HELLO, I'M</p>
          <h1 id="home-title"><span>Rasya</span> <em>Ramadhani.</em></h1>
          <RotatingText ready={ready} />
          <p className="home-description" lang="id">
            Saya belajar membuat aplikasi web di Politeknik Negeri Indramayu.
          </p>
          <div className="home-actions">
            <a href="#about-me" onClick={follow}>Explore Me <ArrowDown size={17} aria-hidden="true" /></a>
            <a href="#contact" onClick={follow}>Contact Me <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <InteractiveIDCard ready={ready} />
      </div>
    </section>
  );
}
