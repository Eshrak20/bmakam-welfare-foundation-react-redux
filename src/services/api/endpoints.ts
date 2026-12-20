import { apiRequest } from "./apiClient";
import type { InquiryData, InquiryType } from "../../types";

export const submitInquiry = (formType: InquiryType, formData: InquiryData) =>
  apiRequest(`/api/inquiries/${formType}`, {
    method: "POST",
    body: JSON.stringify(formData),
  });

export const createDonation = (donation: Record<string, unknown>) =>
  apiRequest("/api/donations", {
    method: "POST",
    body: JSON.stringify(donation),
  });
