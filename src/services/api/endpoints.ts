import { apiRequest } from "./apiClient";

export interface DonationPayload {
  donor_name?: string;
  email?: string;
  phone: string;
  amount: number;
  category: string;
  payment_method: string;
  transaction_id?: string;
  message?: string;
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface SubmissionResponse {
  success: boolean;
  message: string;
  data: { id: number };
}

export const submitDonationRequest = (payload: DonationPayload) =>
  apiRequest<SubmissionResponse>("/donations", { method: "POST", body: JSON.stringify(payload) });

export const submitContactMessageRequest = (payload: ContactMessagePayload) =>
  apiRequest<SubmissionResponse>("/contact-messages", { method: "POST", body: JSON.stringify(payload) });
