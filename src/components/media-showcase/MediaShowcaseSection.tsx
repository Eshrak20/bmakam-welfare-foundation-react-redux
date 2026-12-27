import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { mediaShowcaseCategories, mediaShowcaseImagePairs } from "../../data/mediaShowcase";
import CategorySidebar from "./CategorySidebar";
import MediaGrid from "./MediaGrid";
import MediaHeroBanner from "./MediaHeroBanner";
import "./MediaShowcase.css";

interface MediaShowcaseSectionProps {
  language: "en" | "bn";
  prefix: string;
  navigateOnCategorySelect?: boolean;
  showHeroBanner?: boolean;
}

export default function MediaShowcaseSection({
  language,
  prefix,
  navigateOnCategorySelect = false,
  showHeroBanner = true,
}: MediaShowcaseSectionProps) {
  const navigate = useNavigate();
  const [activeCategoryId, setActiveCategoryId] = useState(mediaShowcaseCategories[0].id);
  const activeIndex = Math.max(0, mediaShowcaseCategories.findIndex((category) => category.id === activeCategoryId));
  const activeCategory = mediaShowcaseCategories[activeIndex];
  const imagePair = mediaShowcaseImagePairs[activeIndex % mediaShowcaseImagePairs.length];
  const videoUrls = [
    import.meta.env.VITE_MEDIA_VIDEO_1_URL?.trim() ?? "",
    import.meta.env.VITE_MEDIA_VIDEO_2_URL?.trim() ?? "",
  ] as const;
  const isBangla = language === "bn";

  const selectCategory = (id: string) => {
    setActiveCategoryId(id);
    if (!navigateOnCategorySelect) return;

    const category = mediaShowcaseCategories.find((item) => item.id === id);
    if (category) navigate(`${prefix}${category.destination}`);
  };

  return (
    <section className="media-showcase" lang={language}>
      {showHeroBanner && (
        <MediaHeroBanner
          language={language}
          eyebrow={isBangla ? "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন" : "B-MAKAM WELFARE FOUNDATION"}
          title={isBangla ? "মানুষের গল্প, পরিবর্তনের গল্প" : "Stories of people. Stories of change."}
          description={
            isBangla
              ? "আমাদের কর্মসূচি, উদ্যোগ ও কমিউনিটির কাজের মুহূর্তগুলো একসাথে দেখুন।"
              : "A closer look at our programs, initiatives and the people behind our work."
          }
        />
      )}
      <section
        className="media-content media-shell"
        aria-label={isBangla ? "মিডিয়া গ্যালারি" : "Media gallery"}
      >
        <CategorySidebar
          categories={mediaShowcaseCategories}
          language={language}
          activeCategoryId={activeCategory.id}
          onSelect={selectCategory}
          prefix={prefix}
        />
        <div className="media-main">
          <div className="media-main__heading">
            <h2>{activeCategory.label[language]}</h2>
            {/* <p>{activeCategory.description[language]}</p> */}
          </div>
          <MediaGrid
            category={activeCategory}
            language={language}
            imagePair={imagePair}
            videoUrls={videoUrls}
          />
        </div>
      </section>
    </section>
  );
}
