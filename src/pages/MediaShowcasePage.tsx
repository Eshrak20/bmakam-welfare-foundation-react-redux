import { useParams } from "react-router-dom";
import MediaShowcaseSection from "../components/media-showcase/MediaShowcaseSection";

export default function MediaShowcasePage() {
  const { lang = "en" } = useParams<{ lang: string }>();
  const language = lang === "bn" || lang === "ar" ? lang : "en";

  return (
    <main>
      <MediaShowcaseSection language={language} prefix={`/${lang}`} />
    </main>
  );
}
