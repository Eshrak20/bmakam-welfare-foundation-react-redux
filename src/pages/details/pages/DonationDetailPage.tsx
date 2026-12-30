import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CircleDollarSign,
  HandHeart,
  ZoomIn,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

import { useAppSelector } from "../../../app/hooks";
import MediaLightbox from "../../../components/media-showcase/MediaLightbox";
import { getMediaLightboxLabels } from "../../../components/media-showcase/mediaLightboxLabels";
import DetailBackButton from "../../../components/navigation/DetailBackButton";

import { getDonationCategoryDescription, getDonationCategoryName } from "../../../features/donations/donationCategoryUtils";

import { campaignImages } from "../../../data/visuals";

import DetailFallback from "../components/DetailFallback";

export default function DonationDetailPage() {
  const { fundId, lang = "en" } = useParams();

  const { t } = useTranslation(["home", "common"]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const item = (useAppSelector((state) => state.donations.data) || []).find(
    (fund) => fund.slug === fundId,
  );

  if (!item) return <DetailFallback />;

  const isBangla = lang === "bn";

  const title = getDonationCategoryName(item, lang);
  const description = getDonationCategoryDescription(item, lang) || t("home:redesign.campaignIntro");

  const image =
    item.image || campaignImages[item.slug] || "/images/forest.webp";

  const supportReasonsValue = isBangla
    ? []
    : t("home:portfolio.supportReasons", {
        returnObjects: true,
      });

  const supportReasons = Array.isArray(supportReasonsValue)
    ? supportReasonsValue.filter(
        (reason): reason is string =>
          typeof reason === "string",
      )
    : [];

  const accountability = isBangla
    ? ""
    : t(
        "home:portfolio.transparencyAccountability.description",
      );

  const accountabilityPracticesValue = isBangla
    ? []
    : t(
        "home:portfolio.transparencyAccountability.practices",
        { returnObjects: true },
      );

  const accountabilityPractices = Array.isArray(
    accountabilityPracticesValue,
  )
    ? accountabilityPracticesValue.filter(
        (practice): practice is string =>
          typeof practice === "string",
      )
    : [];

  return (
    <div className="min-h-full bg-background px-5 pb-[90px] pt-[42px] text-left text-primary max-[760px]:px-0">
      <div className="mx-auto w-full max-w-[1440px]">
        <DetailBackButton
          className="text-[.88rem] text-primary"
          fallbackPath={`/${lang}/#support`}
        >
          {t("common:actions.back")}
        </DetailBackButton>

        <motion.header
          className="grid min-h-0 grid-cols-1 items-center gap-7 py-[34px] pb-10 lg:min-h-[500px] lg:grid-cols-[minmax(0,.9fr)_minmax(420px,1.1fr)] lg:gap-[clamp(38px,7vw,120px)] lg:py-[56px] lg:pb-[62px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="max-w-[650px]">
            <div className="grid size-16 place-items-center rounded-[18px] border border-border bg-gradient-to-br from-secondary to-primary-light text-primary shadow-md max-[760px]:rounded">
              <HandHeart size={34} />
            </div>

            <span className="mt-[18px] block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">
              {isBangla
                ? "বি-মাকাম সহায়তা তহবিল"
                : "B-MAKAM SUPPORT FUND"}
            </span>

            <h1 className="my-3 text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] text-primary [font-family:Georgia,'Noto_Sans_Bengali',serif]">{title}</h1>
            <p className="text-[1.08rem] leading-[1.7] text-muted-foreground">{description}</p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={title}
            className="group relative order-first h-[300px] w-full overflow-hidden rounded-[28px] border-[10px] border-card bg-muted text-start shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:order-none lg:h-[clamp(360px,45vw,560px)] max-[760px]:rounded-none"
          >
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-5 end-5 grid size-12 place-items-center rounded-full bg-black/60 text-white shadow-lg">
              <ZoomIn size={21} aria-hidden="true" />
            </span>
          </button>
        </motion.header>
        <MediaLightbox
          images={[{ id: item.slug, src: image, alt: title, caption: description }]}
          activeIndex={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          labels={getMediaLightboxLabels(lang === "bn" || lang === "ar" ? lang : "en")}
        />

        <article
          className={`mt-4 rounded-[20px] border border-border bg-card p-[clamp(26px,4vw,44px)] shadow-sm max-[760px]:rounded-none [&_p]:mt-[13px] [&_p]:leading-[1.8] ${isBangla
              ? "font-bangla text-base [&_p+p]:border-t [&_p+p]:border-muted [&_p+p]:pt-4"
              : "max-w-[920px] text-muted-foreground [&_h2]:mt-4 [&_h2]:text-[1.3rem] [&_h2]:text-primary"
            }`}
        >
          <span className="mt-[18px] block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">
            {isBangla
              ? "এই উদ্যোগে সহায়তা করুন"
              : "Support a focused cause"}
          </span>

          <h2>{title}</h2>
          <p>{description}</p>

          <p>
            {isBangla
              ? "আপনার অনুদান বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশনকে যত্ন, স্বচ্ছতা ও জবাবদিহিতার সঙ্গে এই ক্ষেত্রে সহায়তা পৌঁছে দিতে সাহায্য করবে।"
              : "Your contribution helps B-MAKAM Welfare Foundation direct resources toward this area of community support with care, transparency and accountability."}
          </p>
        </article>

        {!isBangla && (
          <section
            className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[18px]"
            aria-label="Fund impact and accountability"
          >
            {supportReasons.length > 0 && (
              <article className="min-w-0 rounded-[18px] border border-border bg-gradient-to-br from-card to-background p-[clamp(24px,3vw,36px)] shadow-sm [&_h2]:mt-2.5 [&_h2]:text-[clamp(1.45rem,2.4vw,2rem)] [&_h2]:leading-[1.2] [&_h2]:text-primary [&_h2]:[font-family:Georgia,'Noto_Sans_Bengali',serif] [&_h3]:mt-6 [&_h3]:text-base [&_h3]:text-primary [&_>p]:mt-3.5 [&_>p]:leading-[1.75] [&_>p]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-[11px] [&_ul]:pl-5 [&_ul]:marker:text-warning [&_li]:leading-[1.65] [&_li]:text-muted-foreground">
                <span className="block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">
                  COMMUNITY IMPACT
                </span>

                <h2>How your support can help</h2>

                <ul>
                  {supportReasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </article>
            )}

            {accountability && (
              <article className="min-w-0 rounded-[18px] border border-border bg-gradient-to-br from-card to-background p-[clamp(24px,3vw,36px)] shadow-sm [&_h2]:mt-2.5 [&_h2]:text-[clamp(1.45rem,2.4vw,2rem)] [&_h2]:leading-[1.2] [&_h2]:text-primary [&_h2]:[font-family:Georgia,'Noto_Sans_Bengali',serif] [&_h3]:mt-6 [&_h3]:text-base [&_h3]:text-primary [&_>p]:mt-3.5 [&_>p]:leading-[1.75] [&_>p]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-[11px] [&_ul]:pl-5 [&_ul]:marker:text-warning [&_li]:leading-[1.65] [&_li]:text-muted-foreground">
                <span className="block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">
                  OUR COMMITMENT
                </span>

                <h2>Responsible use of donations</h2>

                <p>{accountability}</p>

                {accountabilityPractices.length > 0 && (
                  <ul>
                    {accountabilityPractices.map(
                      (practice) => (
                        <li key={practice}>{practice}</li>
                      ),
                    )}
                  </ul>
                )}
              </article>
            )}
          </section>
        )}

        <div className="mt-[30px] flex flex-wrap items-center gap-3 min-[761px]:grid min-[761px]:w-full min-[761px]:max-w-[960px] min-[761px]:grid-cols-[max-content_minmax(0,1fr)] min-[761px]:rounded-[14px] min-[761px]:border min-[761px]:border-border min-[761px]:bg-background min-[761px]:p-4 min-[761px]:shadow-sm max-[760px]:mt-6 max-[760px]:grid-cols-1 max-[760px]:items-stretch max-[760px]:gap-2.5">
          <Link
            className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-[9px] bg-primary px-[17px] py-[11px] text-[.86rem] font-bold leading-[1.25] text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md max-[760px]:w-full max-[760px]:rounded-none"
            to={`/${lang}/donation?fund=${item.slug}`}
          >
            {isBangla
              ? "এই তহবিলে অনুদান দিন"
              : "Donate to this fund"}

            <CircleDollarSign size={17} />
          </Link>

          <Link
            className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-[9px] border border-primary/40 bg-card px-4 py-2.5 text-[.86rem] font-bold leading-[1.25] text-primary no-underline transition hover:-translate-y-0.5 hover:border-primary hover:bg-secondary hover:shadow-sm max-[760px]:w-full max-[760px]:rounded-none"
            to={`/${lang}/#support`}
          >
            {isBangla
              ? "অন্যান্য সহায়তার ক্ষেত্র দেখুন"
              : "Explore other ways to help"}

            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}
