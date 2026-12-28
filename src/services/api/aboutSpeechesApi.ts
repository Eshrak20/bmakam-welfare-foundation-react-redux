import { apiRequest } from "./apiClient";
import { parseMediaPage, parseMediaRecord } from "./mediaApi";
import type {
  MediaLanguage,
  MediaPage,
  MediaPaginationLinks,
  MediaPaginationMeta,
} from "../../features/media/mediaTypes";

export type Locale = "en" | "bn" | "ar";

export type Translations = {
  en?: string | null;
  bn?: string | null;
  ar?: string | null;
};

export type AboutUsData = {
  id: number;
  title: string | null;
  description: string | null;
  mission: {
    title: string | null;
    description: string | null;
  };
  vision: {
    title: string | null;
    description: string | null;
  };
  main_image: string | null;
  is_published: boolean;
  published_at: string | null;
  translations: {
    title: Translations;
    description: Translations;
    mission_title: Translations;
    mission_description: Translations;
    vision_title: Translations;
    vision_description: Translations;
  };
};

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
};

export type ApiFailure = {
  success: false;
  message: string;
  data: null;
};

export type SpeechSpeakerType = "chairman" | "president";
export type SpeechSortOption = "sort_order" | "latest" | "oldest";

export interface LeadershipSpeech {
  id: number | string;
  speaker_type: SpeechSpeakerType;
  speaker_name: string;
  designation: string;
  title: string;
  description: string;
  speech_content: string;
  speaker_image: string | null;
  published_at: string | null;
  sort_order: number;
}

export interface SpeechListFilters {
  language: MediaLanguage;
  speakerType?: SpeechSpeakerType;
  sort?: SpeechSortOption;
  page: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNullableString(value: unknown): value is string | null {
  return value === null || isString(value);
}

function isId(value: unknown): value is number | string {
  return typeof value === "number" || typeof value === "string";
}

function isTranslations(value: unknown): value is Translations {
  return isRecord(value)
    && (value.en === undefined || isNullableString(value.en))
    && (value.bn === undefined || isNullableString(value.bn))
    && (value.ar === undefined || isNullableString(value.ar));
}

function isMissionOrVision(value: unknown): value is AboutUsData["mission"] {
  return isRecord(value) && isNullableString(value.title) && isNullableString(value.description);
}

function isAboutUsData(value: unknown): value is AboutUsData {
  if (!isRecord(value) || !isRecord(value.translations)) return false;
  const { translations } = value;

  return isRecord(value)
    && typeof value.id === "number"
    && isNullableString(value.title)
    && isNullableString(value.description)
    && isMissionOrVision(value.mission)
    && isMissionOrVision(value.vision)
    && isNullableString(value.main_image)
    && typeof value.is_published === "boolean"
    && isNullableString(value.published_at)
    && isTranslations(translations.title)
    && isTranslations(translations.description)
    && isTranslations(translations.mission_title)
    && isTranslations(translations.mission_description)
    && isTranslations(translations.vision_title)
    && isTranslations(translations.vision_description);
}

function isSpeech(value: unknown): value is LeadershipSpeech {
  return isRecord(value)
    && isId(value.id)
    && (value.speaker_type === "chairman" || value.speaker_type === "president")
    && isString(value.speaker_name)
    && isString(value.designation)
    && isString(value.title)
    && isString(value.description)
    && isString(value.speech_content)
    && isNullableString(value.speaker_image)
    && isNullableString(value.published_at)
    && Number.isInteger(value.sort_order);
}

export function parseAboutUsResponse(value: unknown): AboutUsData {
  if (
    !isRecord(value)
    || value.success !== true
    || !isString(value.message)
    || !isAboutUsData(value.data)
  ) {
    const message = isRecord(value) && typeof value.message === "string"
      ? value.message
      : "The About Us service returned an invalid response.";
    throw new Error(message);
  }
  return value.data;
}

export function parseSpeechesResponse(value: unknown): MediaPage<LeadershipSpeech> {
  return parseMediaPage(value, isSpeech);
}

export function parseSpeechResponse(value: unknown): LeadershipSpeech {
  return parseMediaRecord(value, isSpeech);
}

export function buildSpeechQuery(filters: SpeechListFilters): string {
  const query = new URLSearchParams({
    lang: filters.language,
    per_page: "12",
    page: String(filters.page),
  });
  if (filters.speakerType) query.set("speaker_type", filters.speakerType);
  if (filters.sort) query.set("sort", filters.sort);
  return query.toString();
}

export async function fetchAboutUs(
  language: Locale,
  signal?: AbortSignal,
): Promise<AboutUsData> {
  const query = new URLSearchParams({ lang: language });
  return parseAboutUsResponse(await apiRequest(`/v1/about-us?${query}`, { signal }));
}

export async function fetchSpeeches(
  filters: SpeechListFilters,
  signal?: AbortSignal,
): Promise<MediaPage<LeadershipSpeech>> {
  return parseSpeechesResponse(await apiRequest(`/v1/speeches?${buildSpeechQuery(filters)}`, { signal }));
}

export async function fetchSpeech(
  id: number | string,
  language: MediaLanguage,
  signal?: AbortSignal,
): Promise<LeadershipSpeech> {
  const query = new URLSearchParams({ lang: language });
  return parseSpeechResponse(await apiRequest(`/v1/speeches/${encodeURIComponent(id)}?${query}`, { signal }));
}

export type { MediaPaginationLinks, MediaPaginationMeta };
