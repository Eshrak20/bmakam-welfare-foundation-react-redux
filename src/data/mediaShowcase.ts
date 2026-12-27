export interface MediaShowcaseCategory {
  id: string;
  label: {
    en: string;
    bn: string;
  };
  description: {
    en: string;
    bn: string;
  };
  destination: string;
}

export const mediaShowcaseCategories: MediaShowcaseCategory[] = [
  {
    id: "programs",
    label: { en: "Our Key Development Programs", bn: "আমাদের  উন্নয়নমূলক কর্মসূচি সমূহ" },
    description: { en: "See the programs building healthier, stronger communities.", bn: "স্বাস্থ্যকর ও শক্তিশালী সমাজ গড়ার কর্মসূচিগুলো দেখুন।" },
    destination: "/#programs",
  },
  {
    id: "initiatives",
    label: { en: "Our Initiatives", bn: "আমাদের ভবিষ্যৎ পরিকল্পনা সমূহসমূহ" },
    description: { en: "Discover the initiatives turning our mission into action.", bn: "আমাদের লক্ষ্যকে বাস্তবে রূপ দেওয়া উদ্যোগগুলো জানুন।" },
    destination: "/#initiatives",
  },
  {
    id: "about",
    label: { en: "About the Foundation", bn: "ফাউন্ডেশন পরিচিতি" },
    description: { en: "Get to know the foundation, its values and its purpose.", bn: "ফাউন্ডেশনের পরিচয়, মূল্যবোধ ও উদ্দেশ্য জানুন।" },
    destination: "/#about",
  },
  {
    id: "get-involved",
    label: { en: "Get Involved", bn: "আমাদের সঙ্গে যুক্ত হোন" },
    description: { en: "Find ways to contribute your time, skills and support.", bn: "আপনার সময়, দক্ষতা ও সহযোগিতা দেওয়ার উপায় খুঁজুন।" },
    destination: "/#get-involved",
  },
  {
    id: "contact",
    label: { en: "Contact Us", bn: "যোগাযোগ করুন" },
    description: { en: "Connect with our team and learn how to reach us.", bn: "আমাদের দলের সঙ্গে যোগাযোগের উপায় জানুন।" },
    destination: "/#contact",
  },
  {
    id: "donate",
    label: { en: "Donate Now", bn: "এখনই অনুদান দিন" },
    description: { en: "Support our work and help create lasting community impact.", bn: "আমাদের কাজে সহায়তা করে সমাজে স্থায়ী পরিবর্তন আনুন।" },
    destination: "/donation",
  },
];

export const mediaShowcaseImagePairs = [
  ["/images/second_banner/img1.jpg", "/images/second_banner/img2.jpg"],
  ["/images/second_banner/img3.jpg", "/images/second_banner/img4.jpg"],
  ["/images/second_banner/img5.jpg", "/images/second_banner/img6.jpg"],
] as const;
