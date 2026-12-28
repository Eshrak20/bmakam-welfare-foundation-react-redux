
import { useParams } from "react-router-dom";
import type { MediaLanguage } from "../../../features/media/mediaTypes";

export function useMediaLanguage(): {
  language: MediaLanguage;
  prefix: string;
} {
  const { lang = "en" } = useParams<{ lang: string }>();

  const language: MediaLanguage =
    lang === "bn" || lang === "ar" ? lang : "en";

  return {
    language,
    prefix: `/${lang}`,
  };
}
