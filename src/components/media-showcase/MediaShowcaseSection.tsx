import { useEffect, useState, type KeyboardEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchMediaAlbumsThunk,
  fetchMediaCategoryThunk,
  fetchMediaCategoriesThunk,
  fetchMediaVideosThunk,
} from "../../features/media/mediaSlice";
import type { MediaLanguage } from "../../features/media/mediaTypes";
import { isValidMediaDateRange, type MediaSortOption } from "../../services/api/mediaApi";
import { localizedMediaText, localizedMediaTitle } from "../../features/media/mediaUtils";
import RichText from "../rich-text/RichText";
import CategorySidebar from "./CategorySidebar";
import MediaFilters from "./MediaFilters";
import MediaGrid from "./MediaGrid";
import MediaHeroBanner from "./MediaHeroBanner";
import MediaPagination from "./MediaPagination";

interface MediaShowcaseSectionProps {
  language: MediaLanguage;
  prefix: string;
  showHeroBanner?: boolean;
}

const copy = {
  en: {
    eyebrow: "B-MAKAM WELFARE FOUNDATION",
    title: "Stories of people. Stories of change.",
    description: "A closer look at our programs, initiatives and the people behind our work.",
    allCategories: "All media",
    albums: "Photo albums",
    videos: "Videos",
    search: "Search media",
    searchPlaceholder: "Search titles and descriptions",
    filters: "Filter media",
    filterDescription: "Choose an event date, year, sort order, or featured status.",
    showFilters: "Filters",
    closeFilters: "Close filters",
    applyFilters: "Show results",
    dateFrom: "Event date from",
    dateTo: "Event date to",
    year: "Year",
    yearPlaceholder: "e.g. 2025",
    sort: "Sort results",
    latest: "Latest first",
    oldest: "Oldest first",
    titleAsc: "Title A–Z",
    titleDesc: "Title Z–A",
    featuredSort: "Featured first",
    manualOrder: "Admin order",
    featuredFilter: "Featured filter",
    allFeatured: "All",
    featuredOnly: "Featured only",
    notFeatured: "Not featured",
    clearFilters: "Clear filters",
    resultCount: "results",
    invalidDateRange: "Enter valid dates, with the start date on or before the end date.",
    invalidYear: "Year must be between 2000 and 2100.",
    loading: "Loading media…",
    noAlbums: "No photo albums match these filters.",
    noVideos: "No videos match these filters.",
    noCategories: "No media categories are available yet.",
    categoriesError: "Media categories could not be loaded.",
    categoryError: "Some information for this category could not be loaded.",
    retry: "Try again",
    emptyImage: "Album cover unavailable",
    videoUnavailable: "This video is currently unavailable.",
    categoryHeading: "Media category",
  },
  bn: {
    eyebrow: "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন",
    title: "মানুষের গল্প, পরিবর্তনের গল্প",
    description: "আমাদের কর্মসূচি, উদ্যোগ ও কমিউনিটির কাজের মুহূর্তগুলো একসাথে দেখুন।",
    allCategories: "সব মিডিয়া",
    albums: "ছবির অ্যালবাম",
    videos: "ভিডিও",
    search: "মিডিয়া খুঁজুন",
    searchPlaceholder: "শিরোনাম ও বিবরণ দিয়ে খুঁজুন",
    filters: "মিডিয়া ফিল্টার",
    filterDescription: "অনুষ্ঠানের তারিখ, বছর, সাজানোর ক্রম বা বিশেষ কনটেন্ট বেছে নিন।",
    showFilters: "ফিল্টার",
    closeFilters: "ফিল্টার বন্ধ করুন",
    applyFilters: "ফলাফল দেখুন",
    dateFrom: "অনুষ্ঠানের শুরুর তারিখ",
    dateTo: "অনুষ্ঠানের শেষ তারিখ",
    year: "বছর",
    yearPlaceholder: "যেমন ২০২৫",
    sort: "ফলাফল সাজান",
    latest: "নতুন আগে",
    oldest: "পুরোনো আগে",
    titleAsc: "শিরোনাম: ক থেকে হ",
    titleDesc: "শিরোনাম: হ থেকে ক",
    featuredSort: "বিশেষ আগে",
    manualOrder: "অ্যাডমিনের সাজানো ক্রম",
    featuredFilter: "বিশেষ কনটেন্ট",
    allFeatured: "সব",
    featuredOnly: "শুধু বিশেষ",
    notFeatured: "বিশেষ নয়",
    clearFilters: "ফিল্টার মুছুন",
    resultCount: "টি ফলাফল",
    invalidDateRange: "সঠিক তারিখ দিন এবং শুরুর তারিখ শেষ তারিখের আগে রাখুন।",
    invalidYear: "বছর ২০০০ থেকে ২১০০-এর মধ্যে হতে হবে।",
    loading: "মিডিয়া লোড হচ্ছে…",
    noAlbums: "এই ফিল্টারে কোনো ছবির অ্যালবাম পাওয়া যায়নি।",
    noVideos: "এই ফিল্টারে কোনো ভিডিও পাওয়া যায়নি।",
    noCategories: "এখনো কোনো মিডিয়া বিভাগ নেই।",
    categoriesError: "মিডিয়া বিভাগ লোড করা যায়নি।",
    categoryError: "এই বিভাগের কিছু তথ্য লোড করা যায়নি।",
    retry: "আবার চেষ্টা করুন",
    emptyImage: "অ্যালবামের কভার পাওয়া যায়নি",
    videoUnavailable: "এই ভিডিওটি বর্তমানে পাওয়া যাচ্ছে না।",
    categoryHeading: "মিডিয়া বিভাগ",
  },
  ar: {
    eyebrow: "مؤسسة بي مقام للرعاية الاجتماعية",
    title: "قصص الناس. قصص التغيير.",
    description: "اكتشف برامجنا ومبادراتنا واللحظات التي تجمع مجتمعنا.",
    allCategories: "كل الوسائط",
    albums: "ألبومات الصور",
    videos: "الفيديوهات",
    search: "ابحث في الوسائط",
    searchPlaceholder: "ابحث في العناوين والأوصاف",
    filters: "تصفية الوسائط",
    filterDescription: "اختر تاريخ الفعالية أو السنة أو ترتيب النتائج أو حالة التمييز.",
    showFilters: "عوامل التصفية",
    closeFilters: "إغلاق عوامل التصفية",
    applyFilters: "عرض النتائج",
    dateFrom: "تاريخ الفعالية من",
    dateTo: "تاريخ الفعالية إلى",
    year: "السنة",
    yearPlaceholder: "مثال: 2025",
    sort: "ترتيب النتائج",
    latest: "الأحدث أولاً",
    oldest: "الأقدم أولاً",
    titleAsc: "العنوان أ–ي",
    titleDesc: "العنوان ي–أ",
    featuredSort: "المميزة أولاً",
    manualOrder: "ترتيب الإدارة",
    featuredFilter: "تصفية المميز",
    allFeatured: "الكل",
    featuredOnly: "المميز فقط",
    notFeatured: "غير مميز",
    clearFilters: "مسح عوامل التصفية",
    resultCount: "نتيجة",
    invalidDateRange: "أدخل تواريخ صحيحة واجعل تاريخ البداية قبل تاريخ النهاية أو مساويًا له.",
    invalidYear: "يجب أن تكون السنة بين 2000 و2100.",
    loading: "جارٍ تحميل الوسائط…",
    noAlbums: "لا توجد ألبومات صور تطابق عوامل التصفية.",
    noVideos: "لا توجد فيديوهات تطابق عوامل التصفية.",
    noCategories: "لا توجد فئات وسائط متاحة بعد.",
    categoriesError: "تعذر تحميل فئات الوسائط.",
    categoryError: "تعذر تحميل بعض معلومات هذه الفئة.",
    retry: "إعادة المحاولة",
    emptyImage: "غلاف الألبوم غير متاح",
    videoUnavailable: "هذا الفيديو غير متاح حاليًا.",
    categoryHeading: "فئة الوسائط",
  },
} satisfies Record<MediaLanguage, Record<string, string>>;

export default function MediaShowcaseSection({
  language,
  prefix,
  showHeroBanner = true,
}: MediaShowcaseSectionProps) {
  const dispatch = useAppDispatch();
  const { categories, category, albums, videos } = useAppSelector((state) => state.media);
  const [activeCategorySlug, setActiveCategorySlug] = useState("");
  const [activeTab, setActiveTab] = useState<"albums" | "videos">("albums");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [year, setYear] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sort, setSort] = useState<MediaSortOption>("latest");
  const [featured, setFeatured] = useState<"all" | "featured" | "not-featured">("all");
  const [albumsPage, setAlbumsPage] = useState(1);
  const [videosPage, setVideosPage] = useState(1);
  const text = copy[language];
  const selectedCategory = category.slug === activeCategorySlug && category.data
    ? category.data
    : categories.data.find((item) => item.slug === activeCategorySlug);
  const selectedTitle = selectedCategory
    ? localizedMediaTitle(selectedCategory, language, selectedCategory.slug)
    : "";
  const selectedDescription = selectedCategory
    ? localizedMediaText(selectedCategory, "description", language, "")
    : "";
  const listState = activeTab === "albums" ? albums : videos;

  useEffect(() => {
    dispatch(fetchMediaCategoriesThunk());
  }, [dispatch]);

  useEffect(() => {
    if (activeCategorySlug) dispatch(fetchMediaCategoryThunk(activeCategorySlug));
  }, [dispatch, activeCategorySlug]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setAlbumsPage(1);
      setVideosPage(1);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  const validDateRange = isValidMediaDateRange(dateFrom, dateTo);
  const yearNumber = Number(year);
  const validYear = !year || (/^\d{4}$/.test(year) && yearNumber >= 2000 && yearNumber <= 2100);
  const filterError = !validDateRange
    ? text.invalidDateRange
    : !validYear
      ? text.invalidYear
      : null;
  const featuredParam = featured === "all" ? undefined : featured === "featured";

  useEffect(() => {
    if (filterError) return;
    dispatch(fetchMediaAlbumsThunk({
      page: albumsPage,
      category: activeCategorySlug || undefined,
      search: debouncedSearch || undefined,
      year: year || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      sort,
      featured: featuredParam,
    }));
  }, [dispatch, albumsPage, activeCategorySlug, debouncedSearch, year, dateFrom, dateTo, sort, featuredParam, filterError]);

  useEffect(() => {
    if (filterError) return;
    dispatch(fetchMediaVideosThunk({
      page: videosPage,
      category: activeCategorySlug || undefined,
      search: debouncedSearch || undefined,
      year: year || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      sort,
      featured: featuredParam,
    }));
  }, [dispatch, videosPage, activeCategorySlug, debouncedSearch, year, dateFrom, dateTo, sort, featuredParam, filterError]);

  const updateCategory = (slug: string) => {
    setActiveCategorySlug(slug);
    setAlbumsPage(1);
    setVideosPage(1);
  };
  const updateSearch = (value: string) => {
    setSearch(value);
  };
  const resetPages = () => {
    setAlbumsPage(1);
    setVideosPage(1);
  };
  const updateSort = (value: MediaSortOption) => {
    setSort(value);
    resetPages();
  };
  const clearFilters = () => {
    setActiveCategorySlug("");
    setSearch("");
    setDebouncedSearch("");
    setYear("");
    setDateFrom("");
    setDateTo("");
    setSort("latest");
    setFeatured("all");
    resetPages();
  };

  const filterParams = {
    category: activeCategorySlug || undefined,
    search: debouncedSearch || undefined,
    year: year || undefined,
    date_from: dateFrom || undefined,
    date_to: dateTo || undefined,
    sort,
    featured: featuredParam,
  };

  const retry = () => {
    if (filterError) return;
    if (activeTab === "albums") {
      dispatch(fetchMediaAlbumsThunk({ page: albumsPage, ...filterParams }));
    } else {
      dispatch(fetchMediaVideosThunk({ page: videosPage, ...filterParams }));
    }
  };

  const updateYear = (value: string) => {
    setYear(value);
    resetPages();
  };
  const updateDateFrom = (value: string) => {
    setDateFrom(value);
    resetPages();
  };
  const updateDateTo = (value: string) => {
    setDateTo(value);
    resetPages();
  };
  const updateFeatured = (value: string) => {
    setFeatured(value === "featured" || value === "not-featured" ? value : "all");
    resetPages();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const target = event.target;
    if (!(target instanceof HTMLButtonElement) || target.getAttribute("role") !== "tab") return;
    event.preventDefault();
    const tabButtons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const currentIndex = tabButtons.indexOf(target);
    const delta = language === "ar"
      ? (event.key === "ArrowRight" ? -1 : 1)
      : (event.key === "ArrowRight" ? 1 : -1);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? tabButtons.length - 1
        : (currentIndex + delta + tabButtons.length) % tabButtons.length;
    tabButtons[nextIndex]?.focus();
    setActiveTab(nextIndex === 0 ? "albums" : "videos");
  };

  return (
    <section className="bg-[#faf9f5] text-[#183427]" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      {showHeroBanner && (
        <MediaHeroBanner
          language={language}
          eyebrow={text.eyebrow}
          title={text.title}
          description={text.description}
        />
      )}
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <MediaFilters
          labels={text}
          search={search}
          categoryActive={Boolean(activeCategorySlug)}
          year={year}
          dateFrom={dateFrom}
          dateTo={dateTo}
          sort={sort}
          featured={featured}
          onSearchChange={updateSearch}
          onYearChange={updateYear}
          onDateFromChange={updateDateFrom}
          onDateToChange={updateDateTo}
          onSortChange={updateSort}
          onFeaturedChange={updateFeatured}
          onClear={clearFilters}
        />
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10" aria-label={text.title}>
          <CategorySidebar
            categories={categories.data}
            language={language}
            activeCategorySlug={activeCategorySlug}
            onSelect={updateCategory}
            allLabel={text.allCategories}
          />
          <div className="min-w-0">
            <div className="mb-5">
            <span className="inline-block text-[.68rem] font-extrabold uppercase tracking-[.15em] text-[#b47720]">{text.categoryHeading}</span>
            <h2 className="mb-2 mt-1 font-serif text-2xl font-bold leading-tight text-[#103e30] sm:text-3xl">{selectedTitle || text.allCategories}</h2>
            {selectedDescription && <RichText content={selectedDescription} className="max-w-3xl text-sm leading-relaxed text-[#52635a] sm:text-base [&_p]:mb-2 [&_p:last-child]:mb-0" />}
            </div>

          <div className="mb-5 flex gap-2 border-b border-[#dfe7dd]" role="tablist" aria-label={text.title} onKeyDown={handleTabKeyDown}>
            <button type="button" role="tab" id="media-albums-tab" aria-controls="media-tab-panel" aria-selected={activeTab === "albums"} onClick={() => setActiveTab("albums")} className={`min-h-11 border-b-[3px] px-4 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720] ${activeTab === "albums" ? "border-[#b47720] text-[#103e30]" : "border-transparent text-[#52635a] hover:text-[#103e30]"}`}>
              {text.albums}
            </button>
            <button type="button" role="tab" id="media-videos-tab" aria-controls="media-tab-panel" aria-selected={activeTab === "videos"} onClick={() => setActiveTab("videos")} className={`min-h-11 border-b-[3px] px-4 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720] ${activeTab === "videos" ? "border-[#b47720] text-[#103e30]" : "border-transparent text-[#52635a] hover:text-[#103e30]"}`}>
              {text.videos}
            </button>
          </div>

          {categories.status === "failed" && (
            <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
              <p>{text.categoriesError} {categories.error}</p>
              <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={() => dispatch(fetchMediaCategoriesThunk())}>{text.retry}</button>
            </div>
          )}
          {categories.status === "succeeded" && categories.data.length === 0 && (
            <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]">{text.noCategories}</p>
          )}
          {category.status === "failed" && category.slug === activeCategorySlug && (
            <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
              <p>{text.categoryError} {category.error}</p>
              <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={() => dispatch(fetchMediaCategoryThunk(activeCategorySlug))}>{text.retry}</button>
            </div>
          )}

          <div
            id="media-tab-panel"
            className="media-tab-panel"
            role="tabpanel"
            aria-labelledby={activeTab === "albums" ? "media-albums-tab" : "media-videos-tab"}
            aria-busy={!filterError && listState.status === "loading"}
          >
            {filterError && <p className="my-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950" role="alert">{filterError}</p>}
            {!filterError && listState.status === "loading" && <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>}
            {!filterError && listState.status === "failed" && (
              <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
                <p>{listState.error}</p>
                <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={retry}>{text.retry}</button>
              </div>
            )}
            {!filterError && listState.status === "succeeded" && listState.meta && (
              <p className="mb-3 text-sm font-bold text-[#52635a]" aria-live="polite">
                {new Intl.NumberFormat(language).format(listState.meta.total)} {text.resultCount}
              </p>
            )}
            {!filterError && listState.status === "succeeded" && listState.data.length === 0 && (
              <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{activeTab === "albums" ? text.noAlbums : text.noVideos}</p>
            )}
            {!filterError && listState.status === "succeeded" && listState.data.length > 0 && (
              <>
                <MediaGrid
                  albums={activeTab === "albums" ? albums.data : []}
                  videos={activeTab === "videos" ? videos.data : []}
                  view={activeTab}
                  language={language}
                  prefix={prefix}
                  emptyImageAlt={text.emptyImage}
                  videoUnavailable={text.videoUnavailable}
                />
                {listState.meta && listState.links && (
                  <MediaPagination
                    meta={listState.meta}
                    links={listState.links}
                    language={language}
                    onPageChange={activeTab === "albums" ? setAlbumsPage : setVideosPage}
                  />
                )}
              </>
            )}
          </div>
          </div>
        </section>
      </div>
    </section>
  );
}
