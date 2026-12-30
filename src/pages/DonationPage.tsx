import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import DonationSupport from "../components/donations/DonationSupport";
import MediaHeroBanner from "../components/media-showcase/MediaHeroBanner";
import { getDonationCategoryName } from "../features/donations/donationCategoryUtils";

export default function DonationPage() {
  const { t, i18n } = useTranslation(["common", "home"]);
  const items = useAppSelector((state) => state.donations.data) || [];
  const [params] = useSearchParams();
  const fund = items.find(({ slug }) => slug === params.get("fund"));
  const rawAmount = params.get("amount") ?? "";
  const amount = /^[1-9]\d{0,8}$/.test(rawAmount) ? rawAmount : "";
  const language = i18n.resolvedLanguage === "bn" ? "bn" : "en";

  return (
    <>
      <MediaHeroBanner
        language={language}
        eyebrow={language === "bn" ? "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন" : "B-MAKAM WELFARE FOUNDATION"}
        title={t("common:nav.donate")}
        description={t("home:redesign.paymentIntro")}
      >
        {fund && (
          <p className="mt-3 font-bold">
            {t("home:redesign.selected")} · {getDonationCategoryName(fund, i18n.resolvedLanguage ?? language)}
            {amount && ` · ${new Intl.NumberFormat(i18n.resolvedLanguage, { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(Number(amount))}`}
          </p>
        )}
      </MediaHeroBanner>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <DonationSupport key={`${params.toString()}-${fund?.slug ?? ""}`} initialAmount={amount} initialCategory={fund?.slug ?? ""} heading={t("home:redesign.inquiry")} />
      </section>
    </>
  );
}
