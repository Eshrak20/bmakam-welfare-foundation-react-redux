import type { LocalizedMediaFields, MediaLanguage } from "./mediaTypes";

type LocalizedRecord = LocalizedMediaFields & Record<string, unknown>;

const languageFallbackOrder: MediaLanguage[] = ["en", "bn", "ar"];

function firstText(values: unknown[]): string | null {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export function localizedMediaText(
  record: LocalizedRecord,
  field: "title" | "name" | "description" | "alt" | "caption",
  language: MediaLanguage,
  fallback: string,
): string {
  const selected = firstText([record[`${field}_${language}`]]);
  const fallbackText = firstText(languageFallbackOrder.map((code) => record[`${field}_${code}`]));
  return selected ?? fallbackText ?? fallback;
}

export function localizedMediaTitle(
  record: LocalizedRecord,
  language: MediaLanguage,
  fallback: string,
): string {
  const title = localizedMediaText(record, "title", language, "");
  return title || localizedMediaText(record, "name", language, fallback);
}

export function mediaBaseUrl(): string {
  const configured = import.meta.env.VITE_MEDIA_BASE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const apiUrl = (
    import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? "http://localhost:8000/api" : "")
  ).replace(/\/+$/, "");
  return apiUrl.replace(/\/api$/i, "");
}

export function mediaFileUrl(path: string | null | undefined, mediaOrigin?: string): string | null {
  if (!path?.trim()) return null;
  const value = path.trim();
  if (/^https?:\/\//i.test(value)) return value;

  const base = (mediaOrigin ?? mediaBaseUrl()).replace(/\/+$/, "");
  if (!base) return null;
  const normalizedPath = value.replace(/^\/+/, "");
  return normalizedPath.startsWith("storage/")
    ? `${base}/${normalizedPath}`
    : `${base}/storage/${normalizedPath}`;
}

export function safeYouTubeEmbedUrl(videoType: string, videoId: string | null | undefined): string | null {
  return videoType === "youtube" && videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)
    ? `https://www.youtube-nocookie.com/embed/${videoId}`
    : null;
}

export function untitledFallback(language: MediaLanguage, type: "album" | "video" = "album"): string {
  if (language === "bn") return type === "video" ? "শিরোনামহীন ভিডিও" : "শিরোনামহীন অ্যালবাম";
  if (language === "ar") return type === "video" ? "فيديو بلا عنوان" : "ألبوم بلا عنوان";
  return type === "video" ? "Untitled video" : "Untitled album";
}

export function mediaDirection(language: MediaLanguage): "ltr" | "rtl" {
  return language === "ar" ? "rtl" : "ltr";
}
