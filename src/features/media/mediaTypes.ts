export type MediaLanguage = "en" | "bn" | "ar";

export interface LocalizedMediaFields {
  [key: string]: unknown;
  title_en?: string | null;
  title_bn?: string | null;
  title_ar?: string | null;
  name_en?: string | null;
  name_bn?: string | null;
  name_ar?: string | null;
  description_en?: string | null;
  description_bn?: string | null;
  description_ar?: string | null;
  alt_en?: string | null;
  alt_bn?: string | null;
  alt_ar?: string | null;
  caption_en?: string | null;
  caption_bn?: string | null;
  caption_ar?: string | null;
}

export interface MediaCategory extends LocalizedMediaFields {
  id: number | string;
  slug: string;
  image?: string | null;
  is_active?: boolean;
  albums_count?: number | null;
}

export interface MediaAlbum extends LocalizedMediaFields {
  id: number | string;
  slug: string;
  category?: MediaCategory | null;
  category_slug?: string | null;
  category_name_en?: string | null;
  category_name_bn?: string | null;
  category_name_ar?: string | null;
  cover_image?: string | null;
  cover_image_path?: string | null;
  cover_path?: string | null;
  event_date?: string | null;
  event_location?: string | null;
  year?: number | string | null;
  images_count?: number | null;
  featured?: boolean;
}

export interface MediaAlbumImage extends LocalizedMediaFields {
  id: number | string;
  image?: string | null;
  thumbnail?: string | null;
  path?: string | null;
  image_path?: string | null;
  url?: string | null;
  alt_en?: string | null;
  alt_bn?: string | null;
  alt_ar?: string | null;
  caption_en?: string | null;
  caption_bn?: string | null;
  caption_ar?: string | null;
}

export interface MediaVideo extends LocalizedMediaFields {
  id: number | string;
  slug: string;
  video_type: string;
  video_id?: string | null;
  video_url?: string | null;
  video_path?: string | null;
  thumbnail_path?: string | null;
  duration?: string | null;
}

export interface MediaPaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
  has_more_pages: boolean;
}

export interface MediaPaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface MediaPage<T> {
  data: T[];
  meta: MediaPaginationMeta;
  links: MediaPaginationLinks;
}

export interface MediaApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

export type MediaRequestStatus = "idle" | "loading" | "succeeded" | "failed";

export interface MediaCollectionState<T> {
  data: T[];
  meta: MediaPaginationMeta | null;
  links: MediaPaginationLinks | null;
  status: MediaRequestStatus;
  error: string | null;
  requestKey: string | null;
  requestId: string | null;
}

export interface MediaRecordState<T> {
  data: T | null;
  status: MediaRequestStatus;
  error: string | null;
  slug: string | null;
  requestId: string | null;
}
