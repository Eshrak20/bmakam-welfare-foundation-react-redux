import { ChevronRight } from "lucide-react";
import type { MediaCategory, MediaLanguage } from "../../features/media/mediaTypes";
import { localizedMediaTitle } from "../../features/media/mediaUtils";

interface CategorySidebarProps {
  categories: MediaCategory[];
  language: MediaLanguage;
  activeCategorySlug: string;
  onSelect: (slug: string) => void;
  allLabel: string;
}

export default function CategorySidebar({
  categories,
  language,
  activeCategorySlug,
  onSelect,
  allLabel,
}: CategorySidebarProps) {
  const items = [{ slug: "", label: allLabel }, ...categories.map((category) => ({
    slug: category.slug,
    label: localizedMediaTitle(category, language, category.slug),
  }))];

  return (
    <aside className="rounded-2xl border border-[#dfe7dd] bg-white p-3 shadow-[0_16px_38px_#103e300c] lg:sticky lg:top-24" aria-label={language === "ar" ? "تصفح الفئات" : language === "bn" ? "বিভাগ ব্রাউজ করুন" : "Browse categories"}>
      <nav className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:overflow-visible" aria-label={language === "ar" ? "فئات الوسائط" : language === "bn" ? "মিডিয়া বিভাগ" : "Media categories"}>
        {items.map((item, index) => {
          const isActive = item.slug === activeCategorySlug;
          return (
            <button
              key={item.slug || "all"}
              type="button"
              className={`group flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-3 text-start transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720] lg:w-full ${
                isActive
                  ? "border-[#e2eadf] bg-[#edf1e8] text-[#103e30]"
                  : "border-transparent text-[#52635a] hover:bg-[#f4f7f2] hover:text-[#103e30]"
              }`}
              onClick={() => onSelect(item.slug)}
              aria-pressed={isActive}
            >
              <span className={`text-[.68rem] font-extrabold tabular-nums ${isActive ? "text-[#b47720]" : "text-[#9baa9c]"}`}>{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1 text-sm font-bold leading-snug">{item.label}</span>
              <ChevronRight className={`size-[17px] shrink-0 transition ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
