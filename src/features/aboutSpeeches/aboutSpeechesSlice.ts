import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchAboutUs,
  fetchSpeeches,
  fetchSpeech,
  type AboutUsData,
  type Locale,
  type LeadershipSpeech,
  type SpeechListFilters,
} from "../../services/api/aboutSpeechesApi";
import { ApiRequestError } from "../../services/api/apiClient";
import type {
  MediaLanguage,
  MediaPaginationLinks,
  MediaPaginationMeta,
} from "../media/mediaTypes";

type RequestStatus = "idle" | "loading" | "succeeded" | "failed";

interface AboutRecordState {
  data: AboutUsData | null;
  language: Locale | null;
  status: RequestStatus;
  error: string | null;
  notFound: boolean;
  requestId: string | null;
}

interface SpeechListState {
  data: LeadershipSpeech[];
  meta: MediaPaginationMeta | null;
  links: MediaPaginationLinks | null;
  requestKey: string | null;
  status: RequestStatus;
  error: string | null;
  requestId: string | null;
}

interface SpeechRecordState {
  data: LeadershipSpeech | null;
  key: string | null;
  status: RequestStatus;
  error: string | null;
  requestId: string | null;
}

export interface AboutSpeechesState {
  about: AboutRecordState;
  speeches: SpeechListState;
  speech: SpeechRecordState;
}

interface AboutSpeechesRootState {
  aboutSpeeches: AboutSpeechesState;
}

const initialState: AboutSpeechesState = {
  about: { data: null, language: null, status: "idle", error: null, notFound: false, requestId: null },
  speeches: {
    data: [],
    meta: null,
    links: null,
    requestKey: null,
    status: "idle",
    error: null,
    requestId: null,
  },
  speech: { data: null, key: null, status: "idle", error: null, requestId: null },
};

function speechListKey(filters: SpeechListFilters): string {
  return JSON.stringify(filters);
}

function speechRecordKey(id: number | string, language: MediaLanguage): string {
  return `${language}:${id}`;
}

export const fetchAboutUsThunk = createAsyncThunk<
  AboutUsData,
  Locale,
  {
    state: AboutSpeechesRootState;
    rejectValue: { message: string; notFound: boolean };
  }
>(
  "aboutSpeeches/fetchAboutUs",
  async (language, { signal, rejectWithValue }) => {
    try {
      return await fetchAboutUs(language, signal);
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 404) {
        return rejectWithValue({ message: error.message, notFound: true });
      }
      throw error;
    }
  },
  {
    condition: (language, { getState }) => {
      const { about } = getState().aboutSpeeches;
      return !(about.language === language && (about.status === "loading" || about.status === "succeeded"));
    },
  },
);

export const fetchSpeechesThunk = createAsyncThunk<
  Awaited<ReturnType<typeof fetchSpeeches>>,
  SpeechListFilters,
  { state: AboutSpeechesRootState }
>(
  "aboutSpeeches/fetchSpeeches",
  async (filters, { signal }) => fetchSpeeches(filters, signal),
  {
    condition: (filters, { getState }) => {
      const { speeches } = getState().aboutSpeeches;
      const key = speechListKey(filters);
      return !(speeches.requestKey === key && (speeches.status === "loading" || speeches.status === "succeeded"));
    },
  },
);

interface FetchSpeechArgs {
  id: number | string;
  language: MediaLanguage;
}

export const fetchSpeechThunk = createAsyncThunk<
  LeadershipSpeech,
  FetchSpeechArgs,
  { state: AboutSpeechesRootState }
>(
  "aboutSpeeches/fetchSpeech",
  async ({ id, language }, { signal }) => fetchSpeech(id, language, signal),
  {
    condition: ({ id, language }, { getState }) => {
      const { speech } = getState().aboutSpeeches;
      const key = speechRecordKey(id, language);
      return !(speech.key === key && (speech.status === "loading" || speech.status === "succeeded"));
    },
  },
);

const aboutSpeechesSlice = createSlice({
  name: "aboutSpeeches",
  initialState,
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchAboutUsThunk.pending, (state, action) => {
      state.about.language = action.meta.arg;
      state.about.data = null;
      state.about.status = "loading";
      state.about.error = null;
      state.about.notFound = false;
      state.about.requestId = action.meta.requestId;
    })
    .addCase(fetchAboutUsThunk.fulfilled, (state, action) => {
      if (state.about.requestId !== action.meta.requestId) return;
      state.about.data = action.payload;
      state.about.status = "succeeded";
      state.about.error = null;
      state.about.notFound = false;
      state.about.requestId = null;
    })
    .addCase(fetchAboutUsThunk.rejected, (state, action) => {
      if (action.meta.condition || state.about.requestId !== action.meta.requestId) return;
      state.about.status = "failed";
      state.about.notFound = action.payload?.notFound ?? false;
      state.about.error = action.payload?.notFound
        ? null
        : action.payload?.message ?? action.error.message ?? "Unable to load About Us content.";
      state.about.requestId = null;
    })
    .addCase(fetchSpeechesThunk.pending, (state, action) => {
      state.speeches.data = [];
      state.speeches.meta = null;
      state.speeches.links = null;
      state.speeches.requestKey = speechListKey(action.meta.arg);
      state.speeches.status = "loading";
      state.speeches.error = null;
      state.speeches.requestId = action.meta.requestId;
    })
    .addCase(fetchSpeechesThunk.fulfilled, (state, action) => {
      if (state.speeches.requestId !== action.meta.requestId) return;
      state.speeches.data = action.payload.data;
      state.speeches.meta = action.payload.meta;
      state.speeches.links = action.payload.links;
      state.speeches.status = "succeeded";
      state.speeches.error = null;
      state.speeches.requestId = null;
    })
    .addCase(fetchSpeechesThunk.rejected, (state, action) => {
      if (action.meta.condition || state.speeches.requestId !== action.meta.requestId) return;
      state.speeches.status = "failed";
      state.speeches.error = action.error.message ?? "Unable to load leadership speeches.";
      state.speeches.requestId = null;
    })
    .addCase(fetchSpeechThunk.pending, (state, action) => {
      state.speech.data = null;
      state.speech.key = speechRecordKey(action.meta.arg.id, action.meta.arg.language);
      state.speech.status = "loading";
      state.speech.error = null;
      state.speech.requestId = action.meta.requestId;
    })
    .addCase(fetchSpeechThunk.fulfilled, (state, action) => {
      if (state.speech.requestId !== action.meta.requestId) return;
      state.speech.data = action.payload;
      state.speech.status = "succeeded";
      state.speech.error = null;
      state.speech.requestId = null;
    })
    .addCase(fetchSpeechThunk.rejected, (state, action) => {
      if (action.meta.condition || state.speech.requestId !== action.meta.requestId) return;
      state.speech.status = "failed";
      state.speech.error = action.error.message ?? "Unable to load this speech.";
      state.speech.requestId = null;
    }),
});

export default aboutSpeechesSlice.reducer;
