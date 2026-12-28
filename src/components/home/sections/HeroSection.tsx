
import { ArrowRight, Heart, Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface HeroSectionProps {
  prefix: string;
}

export default function HeroSection({ prefix }: HeroSectionProps) {
  const { t } = useTranslation(["home", "common"]);

  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_15%_20%,rgba(239,204,128,0.18),transparent_35%),radial-gradient(ellipse_at_85%_75%,rgba(83,160,112,0.22),transparent_35%),linear-gradient(120deg,#082d23_0%,#103e30_55%,#174b37_100%)] text-white">
      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-20 h-[500px] w-[500px] rounded-full bg-emerald-300/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-12 h-32 w-32 rounded-full bg-amber-200/10 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[590px] w-[calc(100%-32px)] items-center gap-12 py-20 sm:w-[calc(100%-48px)] sm:py-24 lg:max-w-[1160px] lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:py-28">
        {/* Main content */}
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-white/10 px-4 py-2 text-sm font-medium text-amber-100 shadow-lg shadow-black/5 backdrop-blur-md">
            <Leaf size={16} />
            <span>{t("home:hero.support")}</span>
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200 sm:text-base">
            {t("home:hero.initiative")}
          </p>

          <h1 className="max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            {t("home:hero.kindness")}
          </h1>

          <p className="mt-6 text-xl font-semibold leading-snug text-amber-200 sm:text-2xl">
            {t("home:hero.title")}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-8 text-emerald-50/80 sm:text-lg">
            {t("home:hero.commitment")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={`${prefix}/donation`}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#efcc80] px-7 py-4 text-sm font-bold text-[#103e30] shadow-xl shadow-black/15 transition duration-300 hover:-translate-y-1 hover:bg-amber-200 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              <Heart size={18} />
              {t("common:actions.donate")}
              <ArrowRight size={18} />
            </Link>

            <span className="text-sm text-emerald-100/70">
              {t("home:hero.socialImpact")}
            </span>
          </div>
        </div>

        {/* Supporting message panel */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-emerald-200/10 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.09] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9">
            <h2 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl flex gap-3">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-200/15 text-amber-200">
                <Heart size={24} />
              </div>
              {t("home:hero.medicalCta")}
            </h2>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">
              {t("home:hero.medicalIntro")}
            </p>
            <div className="mt-6 space-y-4 border-l-2 border-amber-200/60 pl-5 text-sm leading-7 text-emerald-50/80 sm:text-base">
              <p>{t("home:hero.medicalHope")}</p>
              <p>{t("home:hero.medicalPeople")}</p>
            </div>

            <div className="mt-7 border-t border-white/15 pt-6">
              <p className="mt-3 text-md font-medium leading-7 text-amber-100">
                {t("home:hero.sadaqah")}
              </p>
              <p className="mt-3 text-md font-medium leading-7 text-amber-100">
                {t("home:hero.socialImpact")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom transition */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#faf9f5]/10 to-transparent"
      />
    </section>
  );
}
