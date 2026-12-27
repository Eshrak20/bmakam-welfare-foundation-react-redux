import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchFooterRequest, type FooterData } from "../../services/api/endpoints";

type FetchStatus = "idle" | "loading" | "succeeded" | "failed";

interface FooterState {
  data: FooterData | null;
  status: FetchStatus;
  error: string | null;
}

interface FooterRootState {
  footer: FooterState;
}

const initialState: FooterState = { data: null, status: "idle", error: null };

export const fetchFooter = createAsyncThunk<FooterData, void, { state: FooterRootState }>(
  "footer/fetch",
  async () => fetchFooterRequest(),
  { condition: (_, { getState }) => getState().footer.status === "idle" },
);

const footerSlice = createSlice({
  name: "footer",
  initialState,
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchFooter.pending, (state) => {
      state.status = "loading";
      state.error = null;
    })
    .addCase(fetchFooter.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.data = action.payload;
    })
    .addCase(fetchFooter.rejected, (state, action) => {
      if (action.meta.condition) return;
      state.status = "failed";
      state.error = action.error.message ?? "Unable to load footer data.";
    }),
});

export default footerSlice.reducer;
