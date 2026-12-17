import { useMemo, useState } from "react";
import LearningSession from "./LearningSession";
import { sessionCategories } from "./projectsData";

function LearningTimeline({ sessions }) {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [openSession, setOpenSession] = useState(null);
  const filteredSessions = useMemo(
    () => activeFilter === "Semua" ? sessions : sessions.filter((session) => session.category === activeFilter),
    [activeFilter, sessions],
  );

  return (
    <section lang="id" className="learning-timeline" aria-labelledby="learning-timeline-title">
      <div className="project-detail__section-heading">
        <div>
          <p className="project-detail__eyebrow">CATATAN KULIAH</p>
          <h3 id="learning-timeline-title">{sessions.length} pertemuan</h3>
        </div>
        <span className="project-detail__section-count">{filteredSessions.length} ditampilkan</span>
      </div>

      <div className="timeline-filters" aria-label="Filter pertemuan">
        {sessionCategories.map((category) => (
          <button
            className={`timeline-filter${activeFilter === category ? " timeline-filter--active" : ""}`}
            key={category}
            type="button"
            onClick={() => {
              setActiveFilter(category);
              setOpenSession(null);
            }}
            aria-pressed={activeFilter === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="timeline-list">
        {filteredSessions.map((session) => (
          <LearningSession
            key={session.id}
            session={session}
            isOpen={openSession === session.id}
            onToggle={() => setOpenSession((current) => current === session.id ? null : session.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default LearningTimeline;
