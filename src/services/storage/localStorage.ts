import type { InquiryData, InquiryType } from "../../types";

interface Submission {
  id: string;
  formType: InquiryType;
  submittedAt: string;
  formData: InquiryData;
}

export function saveSubmission(formType: InquiryType, formData: InquiryData): Submission {
  const keys: Record<InquiryType, string> = {
    contact:"bmakam_contact_submissions",
    volunteer:"bmakam_volunteer_submissions",
    partnership:"bmakam_partnership_submissions",
    donation:"bmakam_donation_inquiries",
  };
  const key = keys[formType];
  const existing = JSON.parse(localStorage.getItem(key) || "[]") as Submission[];
  const submission: Submission = {
    id: crypto.randomUUID(),
    formType,
    submittedAt: new Date().toISOString(),
    formData,
  };
  localStorage.setItem(key, JSON.stringify([...existing, submission]));
  return submission;
}
