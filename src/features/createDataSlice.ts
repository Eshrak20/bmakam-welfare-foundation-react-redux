import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DataState } from "../types";

export function createDataSlice<T>(name: string, file: string) {
  const fetchData = createAsyncThunk<T>(`${name}/fetch`, async () => {
    const response = await fetch(`/data/${file}`);
    if (!response.ok) throw new Error(`Failed to load ${file}`);
    return (await response.json()) as T;
  });
  const slice = createSlice({
    name,
    initialState: { data: null, status: "idle", error: null } as DataState<T>,
    reducers: {},
    extraReducers: (builder) => builder
      .addCase(fetchData.pending, (state) => { state.status = "loading"; })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "succeeded"; state.data = action.payload as typeof state.data;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "failed"; state.error = action.error.message ?? "Request failed";
      }),
  });
  return { fetchData, reducer: slice.reducer };
}
