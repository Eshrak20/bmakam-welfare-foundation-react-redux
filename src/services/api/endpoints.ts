import { apiRequest } from "./apiClient";

export type DonationPayload = {
  donor_name?: string;
  email?: string;
  phone: string;
  amount: number;
  category: string;
  payment_method: "bank" | "bkash";
  transaction_id?: string;
  message?: string;
};

export type ContactMessagePayload = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export type CreatedRecord = { id: number };
export type SubmissionResponse = {
  success: true;
  message: string;
  data: CreatedRecord;
};

export type FooterContent = {
  id: number;
  long_description_en: string | null;
  long_description_bn: string | null;
  long_description_ar: string | null;
  highlighted_description_en: string | null;
  highlighted_description_bn: string | null;
  highlighted_description_ar: string | null;
  created_at: string;
  updated_at: string;
};

export type FooterAddress = {
  id: number;
  label: string;
  address_en: string;
  address_bn: string;
  address_ar: string;
  phone: string | null;
  email: string | null;
};

export type FooterSocialMedia = {
  id: number;
  platform: string;
  icon: string | null;
  url: string;
};

export type FooterData = {
  content: FooterContent | null;
  addresses: FooterAddress[];
  social_media: FooterSocialMedia[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isCreatedRecord(value: unknown): value is CreatedRecord {
  return isRecord(value) && typeof value.id === "number";
}

function parseSuccess<T>(
  value: unknown,
  isData: (data: unknown) => data is T,
): { success: true; message: string; data: T } {
  if (!isRecord(value) || value.success !== true || typeof value.message !== "string" || !isData(value.data)) {
    throw new Error("The server returned an invalid response. Please try again.");
  }
  return { success: true, message: value.message, data: value.data };
}

function isFooterContent(value: unknown): value is FooterContent {
  return isRecord(value)
    && typeof value.id === "number"
    && hasNullableString(value.long_description_en)
    && hasNullableString(value.long_description_bn)
    && hasNullableString(value.long_description_ar)
    && hasNullableString(value.highlighted_description_en)
    && hasNullableString(value.highlighted_description_bn)
    && hasNullableString(value.highlighted_description_ar)
    && typeof value.created_at === "string"
    && typeof value.updated_at === "string";
}

function isFooterAddress(value: unknown): value is FooterAddress {
  return isRecord(value)
    && typeof value.id === "number"
    && typeof value.label === "string"
    && typeof value.address_en === "string"
    && typeof value.address_bn === "string"
    && typeof value.address_ar === "string"
    && hasNullableString(value.phone)
    && hasNullableString(value.email);
}

function isFooterSocialMedia(value: unknown): value is FooterSocialMedia {
  return isRecord(value)
    && typeof value.id === "number"
    && typeof value.platform === "string"
    && hasNullableString(value.icon)
    && typeof value.url === "string";
}

function isFooterData(value: unknown): value is FooterData {
  return isRecord(value)
    && (value.content === null || isFooterContent(value.content))
    && Array.isArray(value.addresses)
    && value.addresses.every(isFooterAddress)
    && Array.isArray(value.social_media)
    && value.social_media.every(isFooterSocialMedia);
}

export async function submitDonationRequest(payload: DonationPayload): Promise<SubmissionResponse> {
  const response = await apiRequest("/donations", { method: "POST", body: JSON.stringify(payload) });
  return parseSuccess(response, isCreatedRecord);
}

export async function submitContactMessageRequest(payload: ContactMessagePayload): Promise<SubmissionResponse> {
  const response = await apiRequest("/contact-messages", { method: "POST", body: JSON.stringify(payload) });
  return parseSuccess(response, isCreatedRecord);
}

export async function fetchFooterRequest(): Promise<FooterData> {
  const response = await apiRequest("/v1/footer");
  return parseSuccess(response, isFooterData).data;
}
