import type { MediaLanguage } from "../../features/media/mediaTypes";

export interface MediaLightboxLabels {
  close: string;
  previous: string;
  next: string;
  zoomIn: string;
  zoomOut: string;
  resetZoom: string;
  download: string;
  image: string;
}

const labels: Record<MediaLanguage, MediaLightboxLabels> = {
  en: {
    close: "Close image viewer",
    previous: "Previous image",
    next: "Next image",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetZoom: "Reset zoom",
    download: "Download image",
    image: "Image viewer",
  },
  bn: {
    close: "ছবি দেখার উইন্ডো বন্ধ করুন",
    previous: "আগের ছবি",
    next: "পরের ছবি",
    zoomIn: "বড় করে দেখুন",
    zoomOut: "ছোট করে দেখুন",
    resetZoom: "আকার স্বাভাবিক করুন",
    download: "ছবি ডাউনলোড",
    image: "ছবি দেখার উইন্ডো",
  },
  ar: {
    close: "إغلاق عارض الصور",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    resetZoom: "إعادة ضبط التكبير",
    download: "تنزيل الصورة",
    image: "عارض الصور",
  },
};

export function getMediaLightboxLabels(language: MediaLanguage): MediaLightboxLabels {
  return labels[language];
}
