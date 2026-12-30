import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { ZoomIn } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import MediaLightbox, { type MediaLightboxImage } from "../components/media-showcase/MediaLightbox";
import { getMediaLightboxLabels } from "../components/media-showcase/mediaLightboxLabels";
import RichText from "../components/rich-text/RichText";
import DetailBackButton from "../components/navigation/DetailBackButton";
import {
  fetchSectionThunk,
  fetchSectionEntryThunk,
  sectionEntryKey,
} from "../features/sections/sectionsSlice";
import {
  localizedSectionText,
  localizedSectionTitle,
} from "../features/sections/sectionLocalization";
import type { SectionLanguage } from "../features/sections/sectionsTypes";
import { mediaFileUrl } from "../features/media/mediaUtils";

export default function SectionEntryDetailPage() {
  const { lang = "en", sectionSlug = "", entrySlug = "" } = useParams();
  const language: SectionLanguage = lang === "bn" || lang === "ar" ? lang : "en";
  const { t } = useTranslation("common");
  const dispatch = useAppDispatch();
  const request = { sectionSlug, entrySlug };
  const sectionState = useAppSelector((state) => state.sections.records[sectionSlug]);
  const entryState = useAppSelector((state) => state.sections.details[sectionEntryKey(request)]);
  const entry = entryState?.data;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (sectionSlug) dispatch(fetchSectionThunk(sectionSlug));
    if (sectionSlug && entrySlug) {
      dispatch(fetchSectionEntryThunk({ sectionSlug, entrySlug }));
    }
  }, [dispatch, sectionSlug, entrySlug]);

  const title = entry ? localizedSectionText(entry.title, language) : "";
  const cover = mediaFileUrl(entry?.cover_image);
  const galleryImages: MediaLightboxImage[] = [
    ...(cover ? [{ id: "cover", src: cover, alt: title, caption: title }] : []),
    ...(entry?.gallery ?? []).flatMap((image) => {
      const src = mediaFileUrl(image.image);
      if (!src) return [];
      const caption = localizedSectionText(image.caption ?? null, language);
      return [{
        id: image.id,
        src,
        alt: caption || title,
        ...(caption ? { caption } : {}),
      }];
    }),
  ];

  return (
    <main className="min-h-[60vh] bg-background py-8 text-foreground sm:py-12 lg:py-14" lang={language}>
      <article className="mx-auto w-[calc(100%-32px)] max-w-5xl sm:w-[calc(100%-48px)]">
        <DetailBackButton
          fallbackPath={`/${lang}#section-${sectionSlug}`}
          className="mb-6 rounded-md text-sm text-primary"
        >
          {t("actions.back")}
        </DetailBackButton>

        {sectionState?.data && (
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-warning">
            {localizedSectionTitle(sectionState.data, language)}
          </p>
        )}

        {sectionState?.status === "failed" && (
          <div className="mb-5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
            <p>{t("status.error")} {sectionState.error}</p>
            <button
              type="button"
              className="mt-3 min-h-10 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => dispatch(fetchSectionThunk(sectionSlug))}
            >
              {t("actions.retry")}
            </button>
          </div>
        )}

        {entryState?.status === "loading" && (
          <p className="rounded-md border border-border bg-card p-4 text-sm text-muted-foreground" role="status">
            {t("status.loading")}
          </p>
        )}

        {entryState?.status === "failed" && (
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
            <p>{t("status.error")} {entryState.error}</p>
            <button
              type="button"
              className="mt-3 min-h-10 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => dispatch(fetchSectionEntryThunk(request))}
            >
              {t("actions.retry")}
            </button>
          </div>
        )}

        {entry && (
          <>
            <header className="mb-8">
              <h1 className="font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              {cover && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={title}
                  className="group relative mt-6 block w-full overflow-hidden rounded-2xl bg-muted text-start shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <img
                    src={cover}
                    alt={title}
                    className="max-h-[34rem] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-4 end-4 grid size-11 place-items-center rounded-full bg-black/60 text-white shadow-lg">
                    <ZoomIn size={20} aria-hidden="true" />
                  </span>
                </button>
              )}
            </header>

            {localizedSectionText(entry.description, language) && (
              <RichText
                content={localizedSectionText(entry.description, language)}
                className="max-w-3xl leading-8 text-muted-foreground"
              />
            )}

            {entry.gallery && entry.gallery.length > 0 && (
              <section className="mt-10" aria-label={title}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {entry.gallery.map((image) => {
                    const source = mediaFileUrl(image.image);
                    if (!source) return null;
                    const caption = localizedSectionText(image.caption ?? null, language);
                    const imageIndex = galleryImages.findIndex((item) => item.id === image.id);
                    return (
                      <figure key={image.id} className="overflow-hidden rounded-xl border border-border bg-card">
                        <button
                          type="button"
                          onClick={() => imageIndex >= 0 && setLightboxIndex(imageIndex)}
                          aria-label={caption || title}
                          className="group relative block w-full overflow-hidden bg-muted text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          <img
                            src={source}
                            alt={caption || title}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-black/60 text-white shadow-lg">
                            <ZoomIn size={18} aria-hidden="true" />
                          </span>
                        </button>
                        {caption && (
                          <figcaption className="p-3 text-sm text-muted-foreground">
                            <RichText content={caption} className="[&_p]:m-0" />
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              </section>
            )}
            <MediaLightbox
              images={galleryImages}
              activeIndex={lightboxIndex}
              onIndexChange={setLightboxIndex}
              onClose={() => setLightboxIndex(null)}
              labels={getMediaLightboxLabels(language)}
            />
          </>
        )}
      </article>
    </main>
  );
}
