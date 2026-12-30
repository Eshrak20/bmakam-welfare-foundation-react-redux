import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchSectionEntries,
  fetchSection,
  fetchSectionEntry,
  fetchSections,
} from "../../services/api/sectionsApi";
import type {
  ContentSection,
  SectionEntry,
  SectionResource,
  SectionsState,
} from "./sectionsTypes";

interface SectionEntryRequest {
  sectionSlug: string;
  entrySlug: string;
}

interface SectionsRootState {
  sections: SectionsState;
}

const emptyResource = <T>(): SectionResource<T> => ({
  data: null,
  status: "idle",
  error: null,
  requestId: null,
});

export const sectionEntryKey = ({ sectionSlug, entrySlug }: SectionEntryRequest) =>
  JSON.stringify([sectionSlug, entrySlug]);

const initialState: SectionsState = {
  list: emptyResource<ContentSection[]>(),
  records: {},
  entries: {},
  details: {},
};

export const fetchSectionsThunk = createAsyncThunk<
  ContentSection[],
  void,
  { state: SectionsRootState }
>(
  "sections/fetchAll",
  (_, { signal }) => fetchSections(signal),
  {
    condition: (_, { getState }) => {
      const { status } = getState().sections.list;
      return status !== "loading";
    },
  },
);

export const fetchSectionEntriesThunk = createAsyncThunk<
  SectionEntry[],
  string,
  { state: SectionsRootState }
>(
  "sections/fetchEntries",
  (slug, { signal }) => fetchSectionEntries(slug, signal),
  {
    condition: (slug, { getState }) => {
      const status = getState().sections.entries[slug]?.status;
      return status !== "loading";
    },
  },
);

export const fetchSectionThunk = createAsyncThunk<
  ContentSection,
  string,
  { state: SectionsRootState }
>(
  "sections/fetchSection",
  (slug, { signal }) => fetchSection(slug, signal),
  {
    condition: (slug, { getState }) => getState().sections.records[slug]?.status !== "loading",
  },
);

export const fetchSectionEntryThunk = createAsyncThunk<
  SectionEntry,
  SectionEntryRequest,
  { state: SectionsRootState }
>(
  "sections/fetchEntry",
  ({ sectionSlug, entrySlug }, { signal }) => fetchSectionEntry(sectionSlug, entrySlug, signal),
  {
    condition: (request, { getState }) => {
      const status = getState().sections.details[sectionEntryKey(request)]?.status;
      return status !== "loading";
    },
  },
);

function beginResource<T>(resource: SectionResource<T>, requestId: string): void {
  resource.status = "loading";
  resource.error = null;
  resource.requestId = requestId;
}

function failResource<T>(resource: SectionResource<T>, requestId: string, message: string): void {
  if (resource.requestId !== requestId) return;
  resource.status = "failed";
  resource.error = message;
  resource.requestId = null;
}

const sectionsSlice = createSlice({
  name: "sections",
  initialState,
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchSectionsThunk.pending, (state, action) => {
      beginResource(state.list, action.meta.requestId);
    })
    .addCase(fetchSectionsThunk.fulfilled, (state, action) => {
      if (state.list.requestId !== action.meta.requestId) return;
      state.list.data = action.payload;
      state.list.status = "succeeded";
      state.list.error = null;
      state.list.requestId = null;
    })
    .addCase(fetchSectionsThunk.rejected, (state, action) => {
      if (action.meta.condition) return;
      failResource(state.list, action.meta.requestId, action.error.message ?? "Unable to load sections.");
    })
    .addCase(fetchSectionEntriesThunk.pending, (state, action) => {
      const resource = state.entries[action.meta.arg] ??= emptyResource<SectionEntry[]>();
      beginResource(resource, action.meta.requestId);
    })
    .addCase(fetchSectionEntriesThunk.fulfilled, (state, action) => {
      const resource = state.entries[action.meta.arg];
      if (!resource || resource.requestId !== action.meta.requestId) return;
      resource.data = action.payload;
      resource.status = "succeeded";
      resource.error = null;
      resource.requestId = null;
    })
    .addCase(fetchSectionEntriesThunk.rejected, (state, action) => {
      if (action.meta.condition) return;
      const resource = state.entries[action.meta.arg];
      if (resource) {
        failResource(resource, action.meta.requestId, action.error.message ?? "Unable to load section entries.");
      }
    })
    .addCase(fetchSectionThunk.pending, (state, action) => {
      const resource = state.records[action.meta.arg] ??= emptyResource<ContentSection>();
      beginResource(resource, action.meta.requestId);
    })
    .addCase(fetchSectionThunk.fulfilled, (state, action) => {
      const resource = state.records[action.meta.arg];
      if (!resource || resource.requestId !== action.meta.requestId) return;
      resource.data = action.payload;
      resource.status = "succeeded";
      resource.error = null;
      resource.requestId = null;
    })
    .addCase(fetchSectionThunk.rejected, (state, action) => {
      if (action.meta.condition) return;
      const resource = state.records[action.meta.arg];
      if (resource) {
        failResource(resource, action.meta.requestId, action.error.message ?? "Unable to load this section.");
      }
    })
    .addCase(fetchSectionEntryThunk.pending, (state, action) => {
      const key = sectionEntryKey(action.meta.arg);
      const resource = state.details[key] ??= emptyResource<SectionEntry>();
      beginResource(resource, action.meta.requestId);
    })
    .addCase(fetchSectionEntryThunk.fulfilled, (state, action) => {
      const resource = state.details[sectionEntryKey(action.meta.arg)];
      if (!resource || resource.requestId !== action.meta.requestId) return;
      resource.data = action.payload;
      resource.status = "succeeded";
      resource.error = null;
      resource.requestId = null;
    })
    .addCase(fetchSectionEntryThunk.rejected, (state, action) => {
      if (action.meta.condition) return;
      const resource = state.details[sectionEntryKey(action.meta.arg)];
      if (resource) {
        failResource(resource, action.meta.requestId, action.error.message ?? "Unable to load this entry.");
      }
    }),
});

export default sectionsSlice.reducer;
