import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchAboutUsThunk } from "../../../features/aboutSpeeches/aboutSpeechesSlice";
import type { Locale } from "../../../services/api/aboutSpeechesApi";
import RichText from "../../rich-text/RichText";

export default function VisionMissionSection() {
  const { lang = "en" } = useParams<{ lang: string }>();
  const language: Locale = lang === "bn" || lang === "ar" ? lang : "en";
  const isRtl = language === "ar";

  const dispatch = useAppDispatch();
  const about = useAppSelector((state) => state.aboutSpeeches.about);
  const content = about.language === language ? about.data : null;

  useEffect(() => {
    dispatch(fetchAboutUsThunk(language));
  }, [dispatch, language]);

  const hasVision =
    Boolean(content) &&
    (content!.vision.title !== null || content!.vision.description !== null);
  const hasMission =
    Boolean(content) &&
    (content!.mission.title !== null || content!.mission.description !== null);

  if (!content || (!hasVision && !hasMission)) return null;

  const isSingleCard = hasVision !== hasMission;

  return (
    <section
      id="vision-mission"
      dir={isRtl ? "rtl" : "ltr"}
      lang={language}
      aria-label="Vision and Mission"
      className="relative mx-auto w-full max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20"
    >
      {/* Subtle ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-10 -z-10 h-64 rounded-full bg-gradient-to-r from-warning/10 via-primary/5 to-transparent blur-3xl"
      />

      <div
        className={`grid grid-cols-1 gap-5 sm:gap-7 ${isSingleCard ? "" : "lg:grid-cols-12"
          }`}
      >
        {hasVision && (
          <article
            className={`group relative overflow-hidden rounded-3xl border border-border/80 bg-card/95 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-warning/40 hover:shadow-xl sm:p-8 lg:p-10 ${isSingleCard ? "w-full" : "lg:col-span-5"
              }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-warning via-warning/70 to-transparent"
            />
            {content.vision.title !== null && (
              <RichText
                content={content.vision.title}
                className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl lg:text-[34px] lg:leading-[1.15] [&_h2]:m-0 [&_h2]:text-inherit [&_h2]:font-inherit [&_h2]:leading-inherit [&_p]:m-0"
              />
            )}

            {content.vision.description !== null && (
              <RichText
                content={content.vision.description}
                className="text-base leading-7 text-muted-foreground sm:text-[17px] sm:leading-8 [&_p+p]:mt-4 [&_p:last-child]:mb-0"
              />
            )}
          </article>
        )}

        {hasMission && (
          <article
            className={`group relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-muted/35 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-xl sm:p-8 lg:p-10 ${isSingleCard ? "w-full" : "lg:col-span-7"
              }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-warning/70"
            />



            {content.mission.title !== null && (
              <RichText
                content={content.mission.title}
                className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl lg:text-[38px] lg:leading-[1.15] [&_h2]:m-0 [&_h2]:text-inherit [&_h2]:font-inherit [&_h2]:leading-inherit [&_p]:m-0"
              />
            )}

            {content.mission.description !== null && (
              <RichText
                content={content.mission.description}
                className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 [&_p+p]:mt-4 [&_p:last-child]:mb-0"
              />
            )}
          </article>
        )}
      </div>
    </section>
  );
}