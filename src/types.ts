export interface SiteData {
  name: string;
  nameBn: string;
  tagline: string;
  taglineBn: string;
  kindnessMessage?: string;
  kindnessMessageBn?: string;
  initiativeMessage?: string;
  initiativeMessageBn?: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  footer: {
    logo: string;
    about: string;
    aboutBn: string;
    mission: string;
    missionBn: string;
    socialHeading?: string;
    socialHeadingBn?: string;
    quickLinks?: Array<{
      label: string;
      labelBn?: string;
      path: string;
    }>;
    socialLinks: Array<{
      platform: string;
      label: string;
      url: string;
    }>;
  };
}

export interface NavigationItem {
  labelKey: string;
  path: string;
  icon: string;
}

export interface Program {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  status: "active" | "proposed";
  image?: string;
}

export interface Initiative {
  id: string;
  titleKey: string;
  descriptionKey: string;
  status: "proposed" | "active";
  icon?: string;
}

export interface DonationCategory {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
}

export interface ImpactData {
  headingKey: string;
  descriptionKey: string;
  verifiedOnly: boolean;
}

export interface DataState<T> {
  data: T | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export type InquiryType = "contact" | "volunteer" | "partnership" | "donation";

export interface InquiryData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  amount?: string;
  category?: string;
  message: string;
}
