import {
  BookOpen,
  Code2,
  Folder,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const icons = { home: Home, book: BookOpen, code: Code2, folder: Folder };

function ExplorerSidebar({ categories, activeCategory, onCategoryChange, collapsed, onToggle }) {
  return (
    <aside className={`explorer-sidebar${collapsed ? " explorer-sidebar--collapsed" : ""}`} aria-label="Project categories">
      <div className="explorer-sidebar__heading">
        {!collapsed && <span>QUICK ACCESS</span>}
        <button
          className="explorer-icon-button explorer-sidebar__toggle"
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand project sidebar" : "Collapse project sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </button>
      </div>

      <nav>
        <ul className="explorer-sidebar__list">
          {categories.map((category) => {
            const Icon = icons[category.icon] || Folder;
            const isActive = activeCategory === category.id;

            return (
              <li key={category.id}>
                <button
                  className={`explorer-sidebar__item${isActive ? " explorer-sidebar__item--active" : ""}`}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? category.label : undefined}
                >
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  {!collapsed && <span>{category.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {!collapsed && (
        <p className="explorer-sidebar__note">
          Categories without projects remain empty until new work is added.
        </p>
      )}
    </aside>
  );
}

export default ExplorerSidebar;
