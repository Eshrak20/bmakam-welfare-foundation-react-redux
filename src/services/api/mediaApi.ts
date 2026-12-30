import { apiRequest } from "./apiClient";
import type {
  MediaAlbum,
  MediaAlbumImage,
  MediaCategory,
  MediaPage,
  MediaPaginationLinks,
  MediaPaginationMeta,
  MediaVideo,
} from "../../features/media/mediaTypes";

export const MEDIA_PAGE_SIZE = 10;

export type MediaSortOption =
  | "latest"
  | "oldest"
  | "title_asc"
  | "title_desc"
  | "featured"
  | "sort_order";

export interface MediaListFilters {
  page: number;
  category?: string;
  year?: string;
  search?: string;
  date_from?: string;
  date_to?: string;
  sort?: MediaSortOption;
  featured?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isMeta(value: unknown): value is MediaPaginationMeta {
  return isRecord(value)
    && Number.isInteger(value.current_page)
    && Number.isInteger(value.last_page)
    && Number.isInteger(value.per_page)
    && Number.isInteger(value.total)
    && (value.from === null || Number.isInteger(value.from))
    && (value.to === null || Number.isInteger(value.to))
    && typeof value.has_more_pages === "boolean";
}

function isLinks(value: unknown): value is MediaPaginationLinks {
  return isRecord(value)
    && isNullableString(value.first)
    && isNullableString(value.last)
    && isNullableString(value.prev)
    && isNullableString(value.next);
}

function isMediaRecord(value: unknown): value is Record<string, unknown> & { id: string | number; slug: string } {
  return isRecord(value)
    && (typeof value.id === "string" || typeof value.id === "number")
    && typeof value.slug === "string";
}

function throwApiFailure(value: unknown): void {
  if (isRecord(value) && value.success === false) {
    throw new Error(typeof value.message === "string" ? value.message : "The media request was not successful.");
  }
}

export function parseMediaPage<T>(
  value: unknown,
  isItem: (item: unknown) => item is T,
): MediaPage<T> {
  throwApiFailure(value);
  if (
    !isRecord(value)
    || value.success !== true
    || !Array.isArray(value.data)
    || !value.data.every(isItem)
    || !isMeta(value.meta)
    || !isLinks(value.links)
  ) {
    throw new Error("The media service returned an invalid paginated response.");
  }
  return { data: value.data, meta: value.meta, links: value.links };
}

export function parseMediaRecord<T>(
  value: unknown,
  isItem: (item: unknown) => item is T,
): T {
  throwApiFailure(value);
  if (!isRecord(value) || value.success !== true || !isItem(value.data)) {
    throw new Error("The media service returned an invalid record response.");
  }
  return value.data;
}

function isCategory(value: unknown): value is MediaCategory {
  return isMediaRecord(value);
}

function isAlbum(value: unknown): value is MediaAlbum {
  return isMediaRecord(value);
}

function isAlbumImage(value: unknown): value is MediaAlbumImage {
  return isRecord(value) && (typeof value.id === "string" || typeof value.id === "number");
}

function isVideo(value: unknown): value is MediaVideo {
  return isMediaRecord(value) && typeof value.video_type === "string";
}

export function buildMediaQuery(filters: MediaListFilters): string {
  const params = new URLSearchParams({ per_page: String(MEDIA_PAGE_SIZE), page: String(filters.page) });
  if (filters.category) params.set("category", filters.category);
  if (filters.year) params.set("year", filters.year);
  if (filters.date_from) params.set("date_from", filters.date_from);
  if (filters.date_to) params.set("date_to", filters.date_to);
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.featured !== undefined) params.set("featured", filters.featured ? "1" : "0");
  return params.toString();
}

export function isValidMediaDateRange(dateFrom: string, dateTo: string): boolean {
  const isCalendarDate = (date: string) => {
    if (!date) return true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
    const parsedDate = new Date(`${date}T00:00:00.000Z`);
    return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
  };
  return isCalendarDate(dateFrom) && isCalendarDate(dateTo) && (!dateFrom || !dateTo || dateFrom <= dateTo);
}
async function fetchPage<T>(
  path: string,
  isItem: (item: unknown) => item is T,
  signal?: AbortSignal,
): Promise<MediaPage<T>> {
  const response = await apiRequest(path, { signal });
  return parseMediaPage(response, isItem);
}

async function fetchRecord<T>(
  path: string,
  isItem: (item: unknown) => item is T,
  signal?: AbortSignal,
): Promise<T> {
  const response = await apiRequest(path, { signal });
  return parseMediaRecord(response, isItem);
}

export async function fetchMediaCategories(signal?: AbortSignal): Promise<MediaCategory[]> {
  const endpoint = "/v1/media/categories";
  const response = await apiRequest(endpoint, { signal });
  if (import.meta.env.DEV) {
    console.log(`[API] GET ${endpoint} response:`, response);
  }
  throwApiFailure(response);
  if (!isRecord(response) || response.success !== true || !Array.isArray(response.data) || !response.data.every(isCategory)) {
    throw new Error("The media service returned invalid categories.");
  }
  return response.data;
}

export function fetchMediaCategory(slug: string, signal?: AbortSignal): Promise<MediaCategory> {
  return fetchRecord(`/v1/media/categories/${encodeURIComponent(slug)}`, isCategory, signal);
}

export function fetchMediaAlbums(filters: MediaListFilters, signal?: AbortSignal): Promise<MediaPage<MediaAlbum>> {
  return fetchPage(`/v1/media/albums?${buildMediaQuery(filters)}`, isAlbum, signal);
}

export function fetchMediaAlbum(slug: string, signal?: AbortSignal): Promise<MediaAlbum> {
  return fetchRecord(`/v1/media/albums/${encodeURIComponent(slug)}`, isAlbum, signal);
}

export function fetchMediaAlbumImages(
  slug: string,
  page: number,
  signal?: AbortSignal,
): Promise<MediaPage<MediaAlbumImage>> {
  const query = buildMediaQuery({ page });
  return fetchPage(`/v1/media/albums/${encodeURIComponent(slug)}/images?${query}`, isAlbumImage, signal);
}

export function fetchMediaVideos(filters: MediaListFilters, signal?: AbortSignal): Promise<MediaPage<MediaVideo>> {
  return fetchPage(`/v1/media/videos?${buildMediaQuery(filters)}`, isVideo, signal);
}

export function fetchMediaVideo(slug: string, signal?: AbortSignal): Promise<MediaVideo> {
  return fetchRecord(`/v1/media/videos/${encodeURIComponent(slug)}`, isVideo, signal);
}
