import { ChevronRight, Folder, FolderOpen } from "lucide-react";

function ProjectFolder({ project, view, isOpen, onOpen }) {
  return (
    <button
      className={`project-folder project-folder--${view}${isOpen ? " project-folder--open" : ""}`}
      type="button"
      onClick={onOpen}
      aria-expanded={isOpen}
      aria-label={`${isOpen ? "Close" : "Open"} ${project.folderName}`}
    >
      <span className="project-folder__icon" aria-hidden="true">
        {isOpen ? <FolderOpen size={38} strokeWidth={1.4} /> : <Folder size={38} strokeWidth={1.4} />}
      </span>
      <span className="project-folder__body">
        <span className="project-folder__name">{project.folderName}</span>
        <span className="project-folder__meta">{project.category} · Project folder</span>
      </span>
      <ChevronRight className="project-folder__chevron" size={17} aria-hidden="true" />
    </button>
  );
}

export default ProjectFolder;
