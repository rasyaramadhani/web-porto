import { useMemo, useState } from "react";
import { FolderOpen, Grid2X2, List, Search, X } from "lucide-react";
import ExplorerSidebar from "./ExplorerSidebar";
import ProjectDetails from "./ProjectDetails";
import ProjectFolder from "./ProjectFolder";
import { projectCategories, projects } from "./projectsData";
import "./ProjectsExplorer.css";

function ProjectsExplorer() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState("grid");
  const [openProject, setOpenProject] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const visibleProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      const inCategory = activeCategory === "home" || activeCategory === "all" || project.categoryId === activeCategory;
      const inSearch = !query || [project.folderName, project.title, project.category, project.description]
        .some((value) => value.toLowerCase().includes(query));
      return inCategory && inSearch;
    });
  }, [activeCategory, searchTerm]);

  function changeCategory(category) {
    setActiveCategory(category);
    setOpenProject(null);
  }

  return (
    <section className="projects-explorer-section" id="projects" aria-labelledby="projects-heading">
      <div className="projects-explorer-container">
        <header className="projects-explorer-header">
          <div>
            <p className="projects-explorer-eyebrow">PROJECTS</p>
            <h2 id="projects-heading">PROJECT EXPLORER</h2>
            <p>Explore my learning journey and projects.</p>
          </div>
          <div className="projects-explorer-header__status"><span /> Personal workspace</div>
        </header>

        <div className="explorer-window">
          <ExplorerSidebar
            categories={projectCategories}
            activeCategory={activeCategory}
            onCategoryChange={changeCategory}
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed((current) => !current)}
          />

          <div className="explorer-main">
            <div className="explorer-toolbar">
              <div className="explorer-breadcrumb" aria-label="Breadcrumb">
                <span>RASYA</span><span>/</span><strong>{openProject ? openProject.folderName : "Projects"}</strong>
              </div>
              <div className="explorer-toolbar__actions">
                {!openProject && (
                  <>
                    <label className="explorer-search">
                      <Search size={16} aria-hidden="true" />
                      <span className="sr-only">Search projects</span>
                      <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search projects" />
                      {searchTerm && <button type="button" onClick={() => setSearchTerm("")} aria-label="Clear project search"><X size={14} /></button>}
                    </label>
                    <div className="explorer-view-toggle" aria-label="Project view">
                      <button className={view === "grid" ? "is-active" : ""} type="button" onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"}><Grid2X2 size={16} /></button>
                      <button className={view === "list" ? "is-active" : ""} type="button" onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"}><List size={17} /></button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {openProject ? (
              <ProjectDetails project={openProject} onBack={() => setOpenProject(null)} />
            ) : (
              <div className="explorer-content">
                <div className="explorer-content__heading">
                  <div>
                    <p className="explorer-content__eyebrow">{activeCategory === "home" || activeCategory === "all" ? "ALL PROJECTS" : projectCategories.find((category) => category.id === activeCategory)?.label.toUpperCase()}</p>
                    <h3>{visibleProjects.length} {visibleProjects.length === 1 ? "folder" : "folders"}</h3>
                  </div>
                  <p>Click a folder to open its project file.</p>
                </div>

                {visibleProjects.length ? (
                  <div className={`project-folders project-folders--${view}`}>
                    {visibleProjects.map((project) => <ProjectFolder key={project.id} project={project} view={view} onOpen={() => setOpenProject(project)} />)}
                  </div>
                ) : (
                  <div className="explorer-empty">
                    <FolderOpen size={30} strokeWidth={1.4} aria-hidden="true" />
                    <h3>No projects here yet</h3>
                    <p>Projects in this category have not been added.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsExplorer;
