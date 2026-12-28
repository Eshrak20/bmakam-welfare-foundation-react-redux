import type { MediaLanguage, MediaPaginationLinks, MediaPaginationMeta } from "../../features/media/mediaTypes";

interface MediaPaginationProps {
  meta: MediaPaginationMeta;
  links: MediaPaginationLinks;
  language: MediaLanguage;
  onPageChange: (page: number) => void;
}

const labels = {
  en: { previous: "Previous", next: "Next", page: "Page" },
  bn: { previous: "পূর্ববর্তী", next: "পরবর্তী", page: "পৃষ্ঠা" },
  ar: { previous: "السابق", next: "التالي", page: "صفحة" },
} satisfies Record<MediaLanguage, { previous: string; next: string; page: string }>;

export default function MediaPagination({ meta, links, language, onPageChange }: MediaPaginationProps) {
  const text = labels[language];
  const hasPrevious = meta.current_page > 1 && links.prev !== null;
  const hasNext = meta.has_more_pages && links.next !== null;

  if (meta.last_page < 2) return null;

  return (
    <nav className="mt-7 flex items-center justify-center gap-3 text-sm text-[#52635a] sm:gap-5" aria-label={language === "ar" ? "تقسيم الصفحات" : language === "bn" ? "পৃষ্ঠা নেভিগেশন" : "Pagination"}>
      <button type="button" onClick={() => onPageChange(meta.current_page - 1)} disabled={!hasPrevious} className="min-h-10 min-w-20 rounded-lg border border-[#dfe7dd] bg-white px-3 py-2 font-bold text-[#103e30] transition hover:border-[#b47720] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]">
        {text.previous}
      </button>
      <span aria-live="polite">
        {text.page} {meta.current_page} / {meta.last_page}
      </span>
      <button type="button" onClick={() => onPageChange(meta.current_page + 1)} disabled={!hasNext} className="min-h-10 min-w-20 rounded-lg border border-[#dfe7dd] bg-white px-3 py-2 font-bold text-[#103e30] transition hover:border-[#b47720] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]">
        {text.next}
      </button>
    </nav>
  );
}
