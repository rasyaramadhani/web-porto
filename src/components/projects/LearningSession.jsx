import { ChevronDown, FileText } from "lucide-react";

function LearningSession({ session, isOpen, onToggle }) {
  return (
    <article className={`learning-session${isOpen ? " learning-session--open" : ""}`}>
      <button
        className="learning-session__trigger"
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${session.id}-details`}
      >
        <span className="learning-session__number">{String(session.number).padStart(2, "0")}</span>
        <span className="learning-session__icon" aria-hidden="true"><FileText size={17} /></span>
        <span className="learning-session__title">{session.title}</span>
        <span className="learning-session__category">{session.category}</span>
        <ChevronDown className="learning-session__chevron" size={17} aria-hidden="true" />
      </button>

      <div className="learning-session__details" id={`${session.id}-details`} hidden={!isOpen}>
        <div className="learning-session__details-inner">
          <dl>
            <div><dt>Ringkasan materi</dt><dd>{session.summary}</dd></div>
            <div>
              <dt>Learning objectives</dt>
              <dd>
                {Array.isArray(session.objectives) ? (
                  <ul>{session.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
                ) : session.objectives}
              </dd>
            </div>
            <div><dt>Catatan pembelajaran</dt><dd>{session.notes}</dd></div>
          </dl>
        </div>
      </div>
    </article>
  );
}

export default LearningSession;
