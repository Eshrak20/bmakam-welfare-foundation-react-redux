import { useEffect } from "react";
import { PackageOpen } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchSectionEntriesThunk } from "../../../features/sections/sectionsSlice";
import {
  localizedSectionDescription,
  localizedSectionText,
  localizedSectionTitle,
} from "../../../features/sections/sectionLocalization";
import type { ContentSection, SectionLanguage } from "../../../features/sections/sectionsTypes";
import { mediaFileUrl } from "../../../features/media/mediaUtils";
import HomeCardGrid from "../HomeCardGrid";
import HomeSectionHeading from "../HomeSectionHeading";

interface ApiHomeSectionProps {
  section: ContentSection;
  language: SectionLanguage;
  prefix: string;
}

export default function ApiHomeSection({
  section,
  language,
  prefix,
}: ApiHomeSectionProps) {
  const { t } = useTranslation("common");
  const dispatch = useAppDispatch();
  const entries = useAppSelector((state) => state.sections.entries[section.slug]);
  const visibleEntries = (entries?.data ?? []).filter((entry) => entry.show_on_home !== false);

  useEffect(() => {
    dispatch(fetchSectionEntriesThunk(section.slug));
  }, [dispatch, section.slug]);

  const cards = visibleEntries.map((entry) => {
    const cover = mediaFileUrl(entry.cover_image) ?? mediaFileUrl(section.image);
    const shortDescription = localizedSectionText(entry.short_description, language);

    return {
      id: String(entry.id),
      to: `${prefix}/sections/${encodeURIComponent(section.slug)}/${encodeURIComponent(entry.slug)}`,
      image: cover ?? "/images/forest.webp",
      Icon: PackageOpen,
      title: localizedSectionText(entry.title, language),
      description: shortDescription || localizedSectionText(entry.description, language),
      action: t("actions.learn"),
    };
  });

  const title = localizedSectionTitle(section, language);

  return (
    <section
      id={`section-${section.slug}`}
      className="mx-auto w-[calc(100%-32px)] py-11 sm:w-[calc(100%-48px)] sm:py-16 lg:max-w-[1160px] lg:py-[74px]"
      aria-labelledby={`section-${section.slug}-heading`}
      aria-busy={entries?.status === "loading"}
      lang={language}
    >
      <HomeSectionHeading
        id={`section-${section.slug}-heading`}
        title={title}
        subtitle={localizedSectionDescription(section, language)}
      />

      {entries?.status === "loading" && (
        <p className="text-sm text-muted-foreground" role="status">
          {t("status.loading")}
        </p>
      )}

      {entries?.status === "failed" && (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
          <p>{t("status.error")} {entries.error}</p>
          <button
            type="button"
            className="mt-3 min-h-10 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => dispatch(fetchSectionEntriesThunk(section.slug))}
          >
            {t("actions.retry")}
          </button>
        </div>
      )}

      {entries?.status === "succeeded" && <HomeCardGrid cards={cards} />}
    </section>
  );
}
