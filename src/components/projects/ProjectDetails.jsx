import { ArrowLeft, BookOpen, FileText, FolderOpen } from "lucide-react";
import { motion } from "motion/react";
import LearningTimeline from "./LearningTimeline";
import Magnetic from "../motion/Magnetic";

function ProjectDetails({ project, onBack }) {
  return (
    <article className="project-details" aria-labelledby="project-details-title">
      <div className="project-details__topbar">
        <Magnetic as="button" className="explorer-back-button" type="button" onClick={onBack} strength={6}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </Magnetic>
        <span className="project-details__path"><FolderOpen size={15} aria-hidden="true" /> {project.folderName}</span>
      </div>

      <header className="project-detail__hero">
        <motion.span className="project-detail__hero-icon" layoutId={`project-icon-${project.id}`} aria-hidden="true"><FolderOpen size={32} strokeWidth={1.4} /></motion.span>
        <div>
          <p className="project-detail__eyebrow">{project.category}</p>
          <h2 id="project-details-title">{project.title}</h2>
          <p>{project.description}</p>
        </div>
      </header>

      <div className="project-detail__sections">
        <section className="project-detail__overview project-detail__panel">
          <span className="project-detail__panel-icon" aria-hidden="true"><FileText size={18} /></span>
          <div>
            <p className="project-detail__eyebrow">PROJECT OVERVIEW</p>
            <h3>Project overview</h3>
            <p>{project.overview}</p>
          </div>
        </section>

        <LearningTimeline sessions={project.sessions} />

        <section className="project-detail__panel project-detail__placeholder-panel">
          <span className="project-detail__panel-icon" aria-hidden="true"><BookOpen size={18} /></span>
          <div>
            <p className="project-detail__eyebrow">LEARNING MATERIALS</p>
            <h3>Learning materials</h3>
            <p>{project.materials}</p>
          </div>
        </section>

        <section className="project-detail__panel project-detail__placeholder-panel">
          <span className="project-detail__panel-icon" aria-hidden="true"><BookOpen size={18} /></span>
          <div>
            <p className="project-detail__eyebrow">LEARNING OUTCOMES</p>
            <h3>Learning outcomes</h3>
            <p>{project.outcomes}</p>
          </div>
        </section>
      </div>
    </article>
  );
}

export default ProjectDetails;
