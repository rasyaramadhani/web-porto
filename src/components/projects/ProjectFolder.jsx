import { ChevronRight, Folder } from "lucide-react";
import { motion } from "motion/react";

function ProjectFolder({ project, view, autoFocus, onOpen }) {
  return (
    <button
      className={`project-folder project-folder--${view}`}
      type="button"
      onClick={onOpen}
      autoFocus={autoFocus}
      aria-label={`Open ${project.folderName}`}
    >
      <motion.span className="project-folder__icon" layoutId={`project-icon-${project.id}`} aria-hidden="true">
        <Folder size={38} strokeWidth={1.4} />
      </motion.span>
      <span className="project-folder__body">
        <span className="project-folder__name">{project.folderName}</span>
        <span className="project-folder__meta">{project.category} · Project folder</span>
      </span>
      <ChevronRight className="project-folder__chevron" size={17} aria-hidden="true" />
    </button>
  );
}

export default ProjectFolder;
