import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DonationCategory } from "../../types";
import { ApiRequestError } from "../../services/api/apiClient";
import { submitContactMessageRequest, submitDonationRequest, type ContactMessagePayload, type DonationPayload, type SubmissionResponse } from "../../services/api/endpoints";

interface SubmissionState {
  status: "idle" | "loading" | "succeeded" | "failed";
  message: string | null;
  createdId: number | null;
  errors: Record<string, string[]>;
}

interface DonationsState {
  data: DonationCategory[] | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  donation: SubmissionState;
  contact: SubmissionState;
}

const emptySubmission = (): SubmissionState => ({ status: "idle", message: null, createdId: null, errors: {} });
const initialState: DonationsState = { data: null, status: "idle", error: null, donation: emptySubmission(), contact: emptySubmission() };
interface Rejection {
  message: string;
  errors: Record<string, string[]>;
}

export const fetchDonations = createAsyncThunk<DonationCategory[]>("donations/fetch", async () => {
  const response = await fetch("/data/donations.json");
  if (!response.ok) throw new Error("Failed to load donations.json");
  return response.json() as Promise<DonationCategory[]>;
});

const rejectionFromError = (error: unknown, fallback: string): Rejection => {
  if (error instanceof ApiRequestError) return { message: error.message, errors: error.errors };
  return { message: error instanceof Error ? error.message : fallback, errors: {} };
};

export const submitDonation = createAsyncThunk<SubmissionResponse, DonationPayload, { rejectValue: Rejection }>(
  "donations/submitDonation",
  async (payload, { rejectWithValue }) => {
    try {
      return await submitDonationRequest(payload);
    } catch (error) {
      return rejectWithValue(rejectionFromError(error, "Unable to submit the donation."));
    }
  },
);

export const submitContactMessage = createAsyncThunk<SubmissionResponse, ContactMessagePayload, { rejectValue: Rejection }>(
  "donations/submitContactMessage",
  async (payload, { rejectWithValue }) => {
    try {
      return await submitContactMessageRequest(payload);
    } catch (error) {
      return rejectWithValue(rejectionFromError(error, "Unable to send your message."));
    }
  },
);

const pending = (submission: SubmissionState) => { submission.status = "loading"; submission.message = null; submission.createdId = null; submission.errors = {}; };
const fulfilled = (submission: SubmissionState, response: SubmissionResponse) => { submission.status = "succeeded"; submission.message = response.message; submission.createdId = response.data.id; submission.errors = {}; };
const failed = (submission: SubmissionState, message: string, errors: Record<string, string[]>) => { submission.status = "failed"; submission.message = message; submission.createdId = null; submission.errors = errors; };

const donationsSlice = createSlice({
  name: "donations",
  initialState,
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchDonations.pending, (state) => { state.status = "loading"; state.error = null; })
    .addCase(fetchDonations.fulfilled, (state, action) => { state.status = "succeeded"; state.data = action.payload; })
    .addCase(fetchDonations.rejected, (state, action) => { state.status = "failed"; state.error = action.error.message ?? "Unable to load donations."; })
    .addCase(submitDonation.pending, (state) => pending(state.donation))
    .addCase(submitDonation.fulfilled, (state, action) => fulfilled(state.donation, action.payload))
    .addCase(submitDonation.rejected, (state, action) => failed(state.donation, action.payload?.message ?? "Unable to submit the donation.", action.payload?.errors ?? {}))
    .addCase(submitContactMessage.pending, (state) => pending(state.contact))
    .addCase(submitContactMessage.fulfilled, (state, action) => fulfilled(state.contact, action.payload))
    .addCase(submitContactMessage.rejected, (state, action) => failed(state.contact, action.payload?.message ?? "Unable to send your message.", action.payload?.errors ?? {})),
});

export default donationsSlice.reducer;
