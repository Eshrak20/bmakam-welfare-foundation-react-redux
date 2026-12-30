export type SectionLanguage = "en" | "bn" | "ar";

export type SectionRequestStatus = "idle" | "loading" | "succeeded" | "failed";

export interface LocalizedSectionValue {
  value: string;
  translations?: Record<string, string | null>;
}

export type SectionEntryText = LocalizedSectionValue | string | null;

export interface SectionTranslations {
  title?: Record<string, string | null>;
  description?: Record<string, string | null>;
}

export interface ContentSection {
  id: number | string;
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
  sort_order?: number;
  show_on_home?: boolean;
  entries_count?: number;
  translations?: SectionTranslations;
}

export interface SectionEntry {
  id: number | string;
  slug: string;
  status?: string;
  is_featured?: boolean;
  show_on_home?: boolean;
  sort_order?: number;
  title: LocalizedSectionValue;
  short_description: SectionEntryText;
  description: SectionEntryText;
  cover_image: string | null;
  media_category?: string | null;
  gallery?: SectionGalleryImage[] | null;
}

export interface SectionGalleryImage {
  id: number | string;
  image: string;
  caption?: SectionEntryText;
  description?: SectionEntryText;
  sort_order?: number;
}

export interface SectionResource<T> {
  data: T | null;
  status: SectionRequestStatus;
  error: string | null;
  requestId: string | null;
}

export interface SectionsState {
  list: SectionResource<ContentSection[]>;
  records: Record<string, SectionResource<ContentSection>>;
  entries: Record<string, SectionResource<SectionEntry[]>>;
  details: Record<string, SectionResource<SectionEntry>>;
}
