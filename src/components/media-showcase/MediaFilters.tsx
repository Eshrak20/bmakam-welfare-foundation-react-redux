import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { MediaSortOption } from "../../services/api/mediaApi";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

export interface MediaFilterLabels {
  search: string;
  searchPlaceholder: string;
  filters: string;
  filterDescription: string;
  showFilters: string;
  closeFilters: string;
  applyFilters: string;
  dateFrom: string;
  dateTo: string;
  year: string;
  yearPlaceholder: string;
  sort: string;
  latest: string;
  oldest: string;
  titleAsc: string;
  titleDesc: string;
  featuredSort: string;
  manualOrder: string;
  featuredFilter: string;
  allFeatured: string;
  featuredOnly: string;
  notFeatured: string;
  clearFilters: string;
}

interface MediaFiltersProps {
  labels: MediaFilterLabels;
  search: string;
  year: string;
  dateFrom: string;
  dateTo: string;
  sort: MediaSortOption;
  featured: "all" | "featured" | "not-featured";
  categoryActive: boolean;
  onSearchChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onSortChange: (value: MediaSortOption) => void;
  onFeaturedChange: (value: string) => void;
  onClear: () => void;
}

const sortOptions = ["latest", "oldest", "title_asc", "title_desc", "featured", "sort_order"] satisfies MediaSortOption[];

const controlClass = "h-11 w-full min-w-0 rounded-xl border border-[#dfe7dd] bg-white px-3 text-sm font-medium text-[#183427] shadow-sm outline-none transition placeholder:font-normal placeholder:text-[#9baa9c] hover:border-[#bdcbbd] focus-visible:border-[#b47720] focus-visible:ring-4 focus-visible:ring-[#b47720]/15";
const fieldClass = "grid min-w-0 gap-1.5 text-xs font-semibold text-[#52635a]";

interface FilterFieldsProps {
  labels: MediaFilterLabels;
  year: string;
  dateFrom: string;
  dateTo: string;
  sort: MediaSortOption;
  featured: "all" | "featured" | "not-featured";
  onYearChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onSortChange: (value: MediaSortOption) => void;
  onFeaturedChange: (value: string) => void;
}

function FilterFields({
  labels,
  year,
  dateFrom,
  dateTo,
  sort,
  featured,
  onYearChange,
  onDateFromChange,
  onDateToChange,
  onSortChange,
  onFeaturedChange,
}: FilterFieldsProps) {
  return (
    <>
      <label className={fieldClass}>
        <span>{labels.year}</span>
        <input
          className={controlClass}
          type="number"
          min="2000"
          max="2100"
          step="1"
          value={year}
          onChange={(event) => onYearChange(event.currentTarget.value)}
          placeholder={labels.yearPlaceholder}
        />
      </label>
      <label className={fieldClass}>
        <span>{labels.dateFrom}</span>
        <input
          className={controlClass}
          type="date"
          value={dateFrom}
          onChange={(event) => onDateFromChange(event.currentTarget.value)}
        />
      </label>
      <label className={fieldClass}>
        <span>{labels.dateTo}</span>
        <input
          className={controlClass}
          type="date"
          value={dateTo}
          onChange={(event) => onDateToChange(event.currentTarget.value)}
        />
      </label>
      <label className={fieldClass}>
        <span>{labels.sort}</span>
        <span className="relative">
          <select
            className={`${controlClass} appearance-none pe-9`}
            value={sort}
            onChange={(event) => onSortChange(sortOptions.find((option) => option === event.currentTarget.value) ?? "latest")}
          >
            <option value="latest">{labels.latest}</option>
            <option value="oldest">{labels.oldest}</option>
            <option value="title_asc">{labels.titleAsc}</option>
            <option value="title_desc">{labels.titleDesc}</option>
            <option value="featured">{labels.featuredSort}</option>
            <option value="sort_order">{labels.manualOrder}</option>
          </select>
          <ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#819087]" aria-hidden="true" />
        </span>
      </label>
      <label className={fieldClass}>
        <span>{labels.featuredFilter}</span>
        <span className="relative">
          <select
            className={`${controlClass} appearance-none pe-9`}
            value={featured}
            onChange={(event) => onFeaturedChange(event.currentTarget.value)}
          >
            <option value="all">{labels.allFeatured}</option>
            <option value="featured">{labels.featuredOnly}</option>
            <option value="not-featured">{labels.notFeatured}</option>
          </select>
          <ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#819087]" aria-hidden="true" />
        </span>
      </label>
    </>
  );
}

interface SearchFieldProps {
  labels: MediaFilterLabels;
  search: string;
  onSearchChange: (value: string) => void;
  compact?: boolean;
}

function SearchField({ labels, search, onSearchChange, compact = false }: SearchFieldProps) {
  return (
    <label className={`${fieldClass} ${compact ? "min-w-0 flex-1" : ""}`}>
      <span className={compact ? "sr-only" : ""}>{labels.search}</span>
      <span className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#819087]" aria-hidden="true" />
        <input
          className={`${controlClass} py-2 pe-3 ps-10`}
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
          placeholder={labels.searchPlaceholder}
          aria-label={compact ? labels.search : undefined}
        />
      </span>
    </label>
  );
}

export default function MediaFilters({
  labels,
  search,
  year,
  dateFrom,
  dateTo,
  sort,
  featured,
  categoryActive,
  onSearchChange,
  onYearChange,
  onDateFromChange,
  onDateToChange,
  onSortChange,
  onFeaturedChange,
  onClear,
}: MediaFiltersProps) {
  const activeFilterCount = [
    Boolean(search.trim()),
    Boolean(year),
    Boolean(dateFrom),
    Boolean(dateTo),
    sort !== "latest",
    featured !== "all",
    categoryActive,
  ].filter(Boolean).length;

  const filterFields = (
    <FilterFields
      labels={labels}
      year={year}
      dateFrom={dateFrom}
      dateTo={dateTo}
      sort={sort}
      featured={featured}
      onYearChange={onYearChange}
      onDateFromChange={onDateFromChange}
      onDateToChange={onDateToChange}
      onSortChange={onSortChange}
      onFeaturedChange={onFeaturedChange}
    />
  );

  return (
    <section className="mb-6" aria-label={labels.filters}>
      <div className="hidden items-end gap-2.5 rounded-2xl border border-[#dfe7dd] bg-white p-3 shadow-[0_12px_30px_#103e300a] lg:grid lg:grid-cols-[minmax(130px,1.3fr)_minmax(74px,.68fr)_repeat(2,minmax(112px,1fr))_minmax(130px,1.12fr)_minmax(115px,1fr)_auto] xl:gap-3 xl:p-4">
        <SearchField labels={labels} search={search} onSearchChange={onSearchChange} />
        {filterFields}
        <button
          type="button"
          className="mb-px inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-bold text-[#52635a] transition hover:bg-[#f4f7f2] hover:text-[#103e30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]"
          onClick={onClear}
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>{labels.clearFilters}</span>
        </button>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2.5 rounded-2xl border border-[#dfe7dd] bg-white p-3 shadow-[0_12px_30px_#103e300a] lg:hidden">
        <SearchField labels={labels} search={search} onSearchChange={onSearchChange} compact />
        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              className="relative inline-flex h-11 items-center gap-2 rounded-xl border border-[#dfe7dd] bg-white px-3.5 text-sm font-bold text-[#183427] shadow-sm transition hover:border-[#bdcbbd] hover:bg-[#f8faf7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#b47720]/15"
              aria-label={activeFilterCount ? `${labels.showFilters}, ${activeFilterCount}` : labels.showFilters}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span>{labels.showFilters}</span>
              {activeFilterCount > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-[#103e30] text-[10px] font-bold text-white" aria-hidden="true">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" closeLabel={labels.closeFilters} className="overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-7 sm:px-7">
            <div className="mb-5 pe-10">
              <SheetTitle className="text-lg font-bold tracking-tight text-[#103e30]">{labels.filters}</SheetTitle>
              <SheetDescription className="mt-1 text-sm leading-5 text-[#68776d]">{labels.filterDescription}</SheetDescription>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filterFields}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#e7ece5] pt-4">
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#dfe7dd] bg-white px-3 text-sm font-bold text-[#52635a] transition hover:bg-[#f4f7f2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#b47720]/15"
                onClick={onClear}
              >
                <RotateCcw size={15} aria-hidden="true" />
                {labels.clearFilters}
              </button>
              <SheetClose asChild>
                <button
                  type="button"
                  className="h-11 rounded-xl bg-[#103e30] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#18583f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#b47720]/30"
                >
                  {labels.applyFilters}
                </button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </section>
  );
}
