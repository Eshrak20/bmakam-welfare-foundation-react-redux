import { apiRequest } from "./apiClient";
import type {
  ContentSection,
  LocalizedSectionValue,
  SectionEntry,
  SectionGalleryImage,
} from "../../features/sections/sectionsTypes";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isId(value: unknown): value is number | string {
  return typeof value === "number" || typeof value === "string";
}

function isTranslationMap(value: unknown): value is Record<string, string | null> {
  return isRecord(value)
    && Object.values(value).every((translation) => translation === null || typeof translation === "string");
}

function isLocalizedSectionValue(value: unknown): value is LocalizedSectionValue {
  return isRecord(value)
    && typeof value.value === "string"
    && (value.translations === undefined || isTranslationMap(value.translations));
}

function isSectionEntryText(value: unknown): value is SectionEntry["description"] {
  return value === null || typeof value === "string" || isLocalizedSectionValue(value);
}

function isGalleryImage(value: unknown): value is SectionGalleryImage {
  return isRecord(value)
    && isId(value.id)
    && typeof value.image === "string"
    && (value.caption === undefined || isSectionEntryText(value.caption))
    && (value.description === undefined || isSectionEntryText(value.description));
}

function isSection(value: unknown): value is ContentSection {
  return isRecord(value)
    && isId(value.id)
    && typeof value.slug === "string"
    && typeof value.title === "string"
    && (value.description === null || typeof value.description === "string")
    && (value.image === null || typeof value.image === "string")
    && (value.translations === undefined || (
      isRecord(value.translations)
      && (value.translations.title === undefined || isTranslationMap(value.translations.title))
      && (value.translations.description === undefined || isTranslationMap(value.translations.description))
    ));
}

function isSectionEntry(value: unknown): value is SectionEntry {
  return isRecord(value)
    && isId(value.id)
    && typeof value.slug === "string"
    && isLocalizedSectionValue(value.title)
    && isSectionEntryText(value.short_description)
    && isSectionEntryText(value.description)
    && (value.cover_image === null || typeof value.cover_image === "string")
    && (value.gallery === undefined || value.gallery === null || (
      Array.isArray(value.gallery) && value.gallery.every(isGalleryImage)
    ));
}

function responseData(value: unknown): unknown {
  if (isRecord(value) && value.success === false) {
    throw new Error(typeof value.message === "string" ? value.message : "The sections request failed.");
  }
  if (!isRecord(value) || !("data" in value)) {
    throw new Error("The sections service returned an invalid response.");
  }
  return value.data;
}

export function parseSections(value: unknown): ContentSection[] {
  const data = responseData(value);
  if (!Array.isArray(data) || !data.every(isSection)) {
    throw new Error("The sections service returned invalid sections.");
  }
  return data;
}

export function parseSection(value: unknown): ContentSection {
  const data = responseData(value);
  if (!isSection(data)) {
    throw new Error("The sections service returned an invalid section.");
  }
  return data;
}

export function parseSectionEntries(value: unknown): SectionEntry[] {
  const data = responseData(value);
  if (!Array.isArray(data) || !data.every(isSectionEntry)) {
    throw new Error("The sections service returned invalid entries.");
  }
  return data;
}

export function parseSectionEntry(value: unknown): SectionEntry {
  const data = responseData(value);
  if (!isSectionEntry(data)) {
    throw new Error("The sections service returned an invalid entry.");
  }
  return data;
}

export async function fetchSections(signal?: AbortSignal): Promise<ContentSection[]> {
  return parseSections(await apiRequest("/v1/sections", { signal }));
}

export async function fetchSection(
  sectionSlug: string,
  signal?: AbortSignal,
): Promise<ContentSection> {
  const slug = encodeURIComponent(sectionSlug);
  return parseSection(await apiRequest(`/v1/sections/${slug}`, { signal }));
}

export async function fetchSectionEntries(
  sectionSlug: string,
  signal?: AbortSignal,
): Promise<SectionEntry[]> {
  const slug = encodeURIComponent(sectionSlug);
  return parseSectionEntries(await apiRequest(`/v1/sections/${slug}/entries`, { signal }));
}

export async function fetchSectionEntry(
  sectionSlug: string,
  entrySlug: string,
  signal?: AbortSignal,
): Promise<SectionEntry> {
  const section = encodeURIComponent(sectionSlug);
  const entry = encodeURIComponent(entrySlug);
  return parseSectionEntry(await apiRequest(`/v1/sections/${section}/${entry}`, { signal }));
}
