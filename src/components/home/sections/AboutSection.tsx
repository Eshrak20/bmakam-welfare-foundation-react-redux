
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchAboutUsThunk } from "../../../features/aboutSpeeches/aboutSpeechesSlice";
import type { Locale } from "../../../services/api/aboutSpeechesApi";
import RichText from "../../rich-text/RichText";

function AboutMainImage({ source, alt }: { source: string; alt: string }) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) return null;

  return (
    <div className="grid min-h-[460px] w-full place-items-center lg:min-h-[560px]">
      <img
        className="block max-h-[600px] w-full max-w-[520px] rounded-2xl border-[12px] border-white object-contain shadow-[0_20px_45px_#315f3d20] sm:max-h-[680px] sm:max-w-[560px] lg:max-w-[600px]"
        src={source}
        alt={alt}
        loading="lazy"
        onError={() => setUnavailable(true)}
      />
    </div>
  );
}

export default function AboutSection() {
  const { t } = useTranslation(["home", "common"]);
  const { lang = "en" } = useParams<{ lang: string }>();
  const language: Locale = lang === "bn" || lang === "ar" ? lang : "en";
  const dispatch = useAppDispatch();
  const about = useAppSelector((state) => state.aboutSpeeches.about);
  const content = about.language === language ? about.data : null;

  useEffect(() => {
    dispatch(fetchAboutUsThunk(language));
  }, [dispatch, language]);

  return (
    <section id="about" className="bg-muted py-11 sm:py-[69px]" lang={language} aria-busy={about.status === "loading"}>
      <div className="mx-auto grid w-[calc(100%-32px)] grid-cols-1 items-center gap-6 sm:w-[calc(100%-48px)] lg:max-w-[1160px] lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div className="min-w-0 [&_h2]:text-[32px] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-primary [&_h2]:sm:text-[40px] [&_p]:my-4 [&_p]:leading-7 [&_p]:text-muted-foreground">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.14em] text-warning">
            B-MAKAM WELFARE FOUNDATION
          </p>
          {about.status === "loading" && (
            <p className="text-muted-foreground" role="status">{t("common:status.loading")}</p>
          )}
          {about.status === "failed" && about.language === language && about.notFound && (
            <p className="text-muted-foreground" role="status">{t("common:status.aboutUnavailable")}</p>
          )}
          {about.status === "failed" && about.language === language && (
            !about.notFound && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
                <p>{t("common:status.error")} {about.error}</p>
                <button
                  type="button"
                  className="mt-2 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100"
                  onClick={() => dispatch(fetchAboutUsThunk(language))}
                >
                  {language === "bn" ? "আবার চেষ্টা করুন" : language === "ar" ? "إعادة المحاولة" : "Try again"}
                </button>
              </div>
            )
          )}
          {content && (
            <>
              {content.title !== null && (
                <RichText
                  content={content.title}
                  className="text-2xl font-bold leading-tight text-[#103e30] sm:text-3xl [&_p]:m-0"
                />
              )}
              {content.description !== null && (
                <RichText
                  content={content.description}
                  className="leading-8 text-muted-foreground [&_p]:mb-3 [&_p:last-child]:mb-0"
                />
              )}
            </>
          )}

          {/* <Link
            className="mt-4 inline-flex min-h-[46px] w-fit items-center justify-center gap-3 whitespace-nowrap rounded-md border border-primary/40 px-4 py-2.5 text-xs font-bold text-primary transition-colors duration-200 hover:bg-secondary"
            to={`/${lang}#programs`}
          >
            {t("common:actions.learn")}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="mt-4 inline-flex min-h-[46px] w-fit items-center justify-center gap-3 whitespace-nowrap rounded-md border border-primary/40 px-4 py-2.5 text-xs font-bold text-primary transition-colors duration-200 hover:bg-secondary" to={`/${lang}/speeches`}>
            {language === "bn" ? "নেতৃবৃন্দের বক্তব্য" : language === "ar" ? "كلمات القيادة" : "Leadership speeches"}
            <ArrowRight size={17} aria-hidden="true" />
          </Link> */}
        </div>

        {content?.main_image && (
          <AboutMainImage
            key={content.main_image}
            source={content.main_image}
            alt={content.title?.replace(/<[^>]*>/g, "").trim() ?? ""}
          />
        )}
      </div>
    </section>
  );
}
