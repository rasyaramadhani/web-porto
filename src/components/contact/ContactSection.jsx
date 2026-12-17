import { useEffect, useRef, useState } from "react";
import { contacts } from "../../data/contactData";
import Reveal from "../motion/Reveal";
import ContactCard from "./ContactCard";
import ContactClock from "./ContactClock";
import "./Contact.css";

const rows = [contacts.slice(0, 2), contacts.slice(2)];

export default function ContactSection() {
  const [active, setActive] = useState(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!active) return;
    function closeOnEscape(event) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (opener.current.closest("article").contains(document.activeElement)) {
        opener.current.focus({ preventScroll: true });
      }
      setActive(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [active]);

  function toggle(id, button) {
    opener.current = button;
    setActive(current => current === id ? null : id);
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <Reveal className="contact-identity">
          <span><img src="/images/portfolio/photo-1.jpg" width="44" height="44" alt="" loading="lazy" />RASYA.</span>
          <ContactClock />
        </Reveal>
        <Reveal as="header" className="contact-heading" delay={0.06}>
          <p>GET IN TOUCH</p>
          <h2 id="contact-heading">Let's <em>Connect.</em></h2>
          <p>Have a project in mind or simply want to say hello? Feel free to reach out.</p>
        </Reveal>
        {rows.map((row, index) => (
          <Reveal className="contact-row" key={row[0].id} delay={0.1 + index * 0.09}>
            {row.map(contact => (
              <ContactCard key={contact.id} contact={contact} open={active === contact.id} onToggle={toggle} />
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
