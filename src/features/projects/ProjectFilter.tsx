import './projects.css';

interface ProjectFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export function ProjectFilter({ categories, activeCategory, onSelect }: ProjectFilterProps) {
  return (
    <div className="project-filter" role="tablist" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`project-filter__btn ${isActive ? 'project-filter__btn--active' : ''}`}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
