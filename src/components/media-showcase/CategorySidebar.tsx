import { ChevronRight } from "lucide-react";
import type { MediaShowcaseCategory } from "../../data/mediaShowcase";

interface CategorySidebarProps {
  categories: MediaShowcaseCategory[];
  language: "en" | "bn";
  activeCategoryId: string;
  onSelect: (id: string) => void;
  prefix: string;
}

export default function CategorySidebar({
  categories,
  language,
  activeCategoryId,
  onSelect,
  prefix,
}: CategorySidebarProps) {
  const isBangla = language === "bn";
  const activeCategory = categories.find((category) => category.id === activeCategoryId) ?? categories[0];

  return (
    <aside className="media-sidebar" aria-label={isBangla ? "বিষয় নির্বাচন" : "Choose a topic"}>
      <div className="media-sidebar__heading">
      </div>
      <nav className="media-category-list">
        {categories.map((category, index) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              className={`media-category${isActive ? " is-active" : ""}`}
              onClick={() => onSelect(category.id)}
              aria-current={isActive ? "true" : undefined}
            >
              <span className="media-category__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="media-category__label">{category.label[language]}</span>
              <ChevronRight className="media-category__arrow" size={17} aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
