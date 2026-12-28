import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchMediaAlbum,
  fetchMediaAlbumImages,
  fetchMediaAlbums,
  fetchMediaCategory,
  fetchMediaCategories,
  fetchMediaVideo,
  fetchMediaVideos,
  type MediaListFilters,
} from "../../services/api/mediaApi";
import { ApiRequestError } from "../../services/api/apiClient";
import type {
  MediaAlbum,
  MediaAlbumImage,
  MediaCategory,
  MediaCollectionState,
  MediaPage,
  MediaRecordState,
  MediaVideo,
} from "./mediaTypes";

interface MediaState {
  categories: Omit<MediaCollectionState<MediaCategory>, "meta" | "links">;
  category: MediaRecordState<MediaCategory>;
  albums: MediaCollectionState<MediaAlbum>;
  album: MediaRecordState<MediaAlbum>;
  images: MediaCollectionState<MediaAlbumImage> & { albumSlug: string | null };
  videos: MediaCollectionState<MediaVideo>;
  video: MediaRecordState<MediaVideo>;
}

interface MediaRootState {
  media: MediaState;
}

interface MediaThunkError {
  message: string;
  status?: number;
  errors?: Record<string, string[]>;
}

const emptyCollection = <T>(): MediaCollectionState<T> => ({
  data: [],
  meta: null,
  links: null,
  status: "idle",
  error: null,
  requestKey: null,
  requestId: null,
});

const emptyRecord = <T>(): MediaRecordState<T> => ({
  data: null,
  status: "idle",
  error: null,
  slug: null,
  requestId: null,
});

const initialState: MediaState = {
  categories: { data: [], status: "idle", error: null, requestKey: null, requestId: null },
  category: emptyRecord(),
  albums: emptyCollection(),
  album: emptyRecord(),
  images: { ...emptyCollection(), albumSlug: null },
  videos: emptyCollection(),
  video: emptyRecord(),
};

function listKey(filters: MediaListFilters): string {
  return JSON.stringify(filters);
}

function recordIsPendingOrLoaded<T>(record: MediaRecordState<T>, slug: string): boolean {
  return record.slug === slug && (record.status === "loading" || record.status === "succeeded");
}

export const fetchMediaCategoriesThunk = createAsyncThunk<MediaCategory[], void, { state: MediaRootState }>(
  "media/fetchCategories",
  async (_, { signal }) => fetchMediaCategories(signal),
  { condition: (_, { getState }) => getState().media.categories.status !== "loading" && getState().media.categories.status !== "succeeded" },
);

export const fetchMediaCategoryThunk = createAsyncThunk<MediaCategory, string, { state: MediaRootState }>(
  "media/fetchCategory",
  async (slug, { signal }) => fetchMediaCategory(slug, signal),
  { condition: (slug, { getState }) => !recordIsPendingOrLoaded(getState().media.category, slug) },
);

export const fetchMediaAlbumsThunk = createAsyncThunk<
  MediaPage<MediaAlbum>,
  MediaListFilters,
  { state: MediaRootState; rejectValue: MediaThunkError }
>(
  "media/fetchAlbums",
  async (filters, { signal, rejectWithValue }) => {
    try {
      return await fetchMediaAlbums(filters, signal);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        return rejectWithValue({ message: error.message, status: error.status, errors: error.errors });
      }
      throw error;
    }
  },
  {
    condition: (filters, { getState }) => {
      const { albums } = getState().media;
      const key = listKey(filters);
      return !(albums.requestKey === key && (albums.status === "loading" || albums.status === "succeeded"));
    },
  },
);

export const fetchMediaAlbumThunk = createAsyncThunk<MediaAlbum, string, { state: MediaRootState }>(
  "media/fetchAlbum",
  async (slug, { signal }) => fetchMediaAlbum(slug, signal),
  { condition: (slug, { getState }) => !recordIsPendingOrLoaded(getState().media.album, slug) },
);

interface FetchAlbumImagesArgs {
  slug: string;
  page: number;
}

export const fetchMediaAlbumImagesThunk = createAsyncThunk<
  MediaPage<MediaAlbumImage>,
  FetchAlbumImagesArgs,
  { state: MediaRootState }
>(
  "media/fetchAlbumImages",
  async ({ slug, page }, { signal }) => fetchMediaAlbumImages(slug, page, signal),
  {
    condition: ({ slug, page }, { getState }) => {
      const { images } = getState().media;
      const key = JSON.stringify({ slug, page });
      return !(images.requestKey === key && (images.status === "loading" || images.status === "succeeded"));
    },
  },
);

export const fetchMediaVideosThunk = createAsyncThunk<
  MediaPage<MediaVideo>,
  MediaListFilters,
  { state: MediaRootState; rejectValue: MediaThunkError }
>(
  "media/fetchVideos",
  async (filters, { signal, rejectWithValue }) => {
    try {
      return await fetchMediaVideos(filters, signal);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        return rejectWithValue({ message: error.message, status: error.status, errors: error.errors });
      }
      throw error;
    }
  },
  {
    condition: (filters, { getState }) => {
      const { videos } = getState().media;
      const key = listKey(filters);
      return !(videos.requestKey === key && (videos.status === "loading" || videos.status === "succeeded"));
    },
  },
);

export const fetchMediaVideoThunk = createAsyncThunk<MediaVideo, string, { state: MediaRootState }>(
  "media/fetchVideo",
  async (slug, { signal }) => fetchMediaVideo(slug, signal),
  { condition: (slug, { getState }) => !recordIsPendingOrLoaded(getState().media.video, slug) },
);

function beginCollection<T>(state: MediaCollectionState<T>, key: string, requestId: string): void {
  state.data = [];
  state.meta = null;
  state.links = null;
  state.status = "loading";
  state.error = null;
  state.requestKey = key;
  state.requestId = requestId;
}

function finishCollection<T>(state: MediaCollectionState<T>, page: MediaPage<T>): void {
  state.data = page.data;
  state.meta = page.meta;
  state.links = page.links;
  state.status = "succeeded";
  state.error = null;
  state.requestId = null;
}

function failCollection<T>(state: MediaCollectionState<T>, error: string): void {
  state.status = "failed";
  state.error = error;
  state.requestId = null;
}

function getListFailureMessage(payload: MediaThunkError | undefined, fallback?: string): string {
  if (payload?.status === 422) {
    const validationMessages = Object.values(payload.errors ?? {}).flat();
    return validationMessages.length
      ? validationMessages.join(" ")
      : payload.message || "The selected filters are invalid. Please check the date range and try again.";
  }
  return payload?.message ?? fallback ?? "The media request failed.";
}

const mediaSlice = createSlice({
  name: "media",
  initialState,
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchMediaCategoriesThunk.pending, (state, action) => {
      state.categories.data = [];
      state.categories.status = "loading";
      state.categories.error = null;
      state.categories.requestId = action.meta.requestId;
    })
    .addCase(fetchMediaCategoriesThunk.fulfilled, (state, action) => {
      if (state.categories.requestId !== action.meta.requestId) return;
      state.categories.data = action.payload;
      state.categories.status = "succeeded";
      state.categories.error = null;
      state.categories.requestId = null;
    })
    .addCase(fetchMediaCategoriesThunk.rejected, (state, action) => {
      if (action.meta.condition || state.categories.requestId !== action.meta.requestId) return;
      state.categories.status = "failed";
      state.categories.error = action.error.message ?? "Unable to load media categories.";
      state.categories.requestId = null;
    })
    .addCase(fetchMediaCategoryThunk.pending, (state, action) => {
      state.category.data = null;
      state.category.status = "loading";
      state.category.error = null;
      state.category.slug = action.meta.arg;
      state.category.requestId = action.meta.requestId;
    })
    .addCase(fetchMediaCategoryThunk.fulfilled, (state, action) => {
      if (state.category.requestId !== action.meta.requestId) return;
      state.category.data = action.payload;
      state.category.status = "succeeded";
      state.category.error = null;
      state.category.requestId = null;
    })
    .addCase(fetchMediaCategoryThunk.rejected, (state, action) => {
      if (action.meta.condition || state.category.requestId !== action.meta.requestId) return;
      state.category.status = "failed";
      state.category.error = action.error.message ?? "Unable to load this media category.";
      state.category.requestId = null;
    })
    .addCase(fetchMediaAlbumsThunk.pending, (state, action) => {
      beginCollection(state.albums, listKey(action.meta.arg), action.meta.requestId);
    })
    .addCase(fetchMediaAlbumsThunk.fulfilled, (state, action) => {
      if (state.albums.requestId !== action.meta.requestId) return;
      finishCollection(state.albums, action.payload);
    })
    .addCase(fetchMediaAlbumsThunk.rejected, (state, action) => {
      if (action.meta.condition || state.albums.requestId !== action.meta.requestId) return;
      failCollection(state.albums, getListFailureMessage(action.payload, action.error.message));
    })
    .addCase(fetchMediaAlbumThunk.pending, (state, action) => {
      state.album.data = null;
      state.album.status = "loading";
      state.album.error = null;
      state.album.slug = action.meta.arg;
      state.album.requestId = action.meta.requestId;
    })
    .addCase(fetchMediaAlbumThunk.fulfilled, (state, action) => {
      if (state.album.requestId !== action.meta.requestId) return;
      state.album.data = action.payload;
      state.album.status = "succeeded";
      state.album.error = null;
      state.album.requestId = null;
    })
    .addCase(fetchMediaAlbumThunk.rejected, (state, action) => {
      if (action.meta.condition || state.album.requestId !== action.meta.requestId) return;
      state.album.status = "failed";
      state.album.error = action.error.message ?? "Unable to load this album.";
      state.album.requestId = null;
    })
    .addCase(fetchMediaAlbumImagesThunk.pending, (state, action) => {
      const key = JSON.stringify(action.meta.arg);
      beginCollection(state.images, key, action.meta.requestId);
      state.images.albumSlug = action.meta.arg.slug;
    })
    .addCase(fetchMediaAlbumImagesThunk.fulfilled, (state, action) => {
      if (state.images.requestId !== action.meta.requestId) return;
      finishCollection(state.images, action.payload);
    })
    .addCase(fetchMediaAlbumImagesThunk.rejected, (state, action) => {
      if (action.meta.condition || state.images.requestId !== action.meta.requestId) return;
      failCollection(state.images, action.error.message ?? "Unable to load album photographs.");
    })
    .addCase(fetchMediaVideosThunk.pending, (state, action) => {
      beginCollection(state.videos, listKey(action.meta.arg), action.meta.requestId);
    })
    .addCase(fetchMediaVideosThunk.fulfilled, (state, action) => {
      if (state.videos.requestId !== action.meta.requestId) return;
      finishCollection(state.videos, action.payload);
    })
    .addCase(fetchMediaVideosThunk.rejected, (state, action) => {
      if (action.meta.condition || state.videos.requestId !== action.meta.requestId) return;
      failCollection(state.videos, getListFailureMessage(action.payload, action.error.message));
    })
    .addCase(fetchMediaVideoThunk.pending, (state, action) => {
      state.video.data = null;
      state.video.status = "loading";
      state.video.error = null;
      state.video.slug = action.meta.arg;
      state.video.requestId = action.meta.requestId;
    })
    .addCase(fetchMediaVideoThunk.fulfilled, (state, action) => {
      if (state.video.requestId !== action.meta.requestId) return;
      state.video.data = action.payload;
      state.video.status = "succeeded";
      state.video.error = null;
      state.video.requestId = null;
    })
    .addCase(fetchMediaVideoThunk.rejected, (state, action) => {
      if (action.meta.condition || state.video.requestId !== action.meta.requestId) return;
      state.video.status = "failed";
      state.video.error = action.error.message ?? "Unable to load this video.";
      state.video.requestId = null;
    }),
});

export default mediaSlice.reducer;
