import type {
  ContentSection,
  SectionEntryText,
  SectionLanguage,
} from "./sectionsTypes";

const languageFallbackOrder: SectionLanguage[] = ["en", "bn", "ar"];

function firstText(values: Array<string | null | undefined>): string {
  return values.find((value) => typeof value === "string" && value.trim())?.trim() ?? "";
}

export function localizedSectionText(
  value: SectionEntryText,
  language: SectionLanguage,
): string {
  if (typeof value === "string") return value;
  if (!value) return "";

  const translations = value.translations ?? {};
  return firstText([
    translations[language],
    ...languageFallbackOrder.map((locale) => translations[locale]),
    value.value,
  ]);
}

export function localizedSectionTitle(
  section: ContentSection,
  language: SectionLanguage,
): string {
  const translations = section.translations?.title ?? {};
  return firstText([
    translations[language],
    ...languageFallbackOrder.map((locale) => translations[locale]),
    section.title,
  ]);
}

export function localizedSectionDescription(
  section: ContentSection,
  language: SectionLanguage,
): string {
  const translations = section.translations?.description ?? {};
  return firstText([
    translations[language],
    ...languageFallbackOrder.map((locale) => translations[locale]),
    section.description,
  ]);
}
