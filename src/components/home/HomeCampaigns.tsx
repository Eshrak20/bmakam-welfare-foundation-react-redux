import { ArrowRight, BookOpen, Heart, PackageOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import { getDonationCategoryDescription, getDonationCategoryName } from "../../features/donations/donationCategoryUtils";
import { campaignImages } from "../../data/visuals";
import HomeCardGrid from "./HomeCardGrid";
import HomeSectionHeading from "./HomeSectionHeading";

const campaignIcons = [Heart, BookOpen, PackageOpen];

export default function HomeCampaigns({ prefix }: { prefix: string }) {
  const { t, i18n } = useTranslation(["home", "common"]);
  const funds = useAppSelector((state) => state.donations.data);
  const fundsStatus = useAppSelector((state) => state.donations.status);
  const fundsError = useAppSelector((state) => state.donations.error);
  const cards = (funds ?? []).slice(0, campaignIcons.length).map((fund, index) => {
    const Icon = campaignIcons[index] ?? Heart;
    const action = t("redesign.supportFund");
    return {
      id: fund.slug,
      to: `${prefix}/donation/${fund.slug}`,
      image: fund.image || campaignImages[fund.slug] || "/images/hills.webp",
      Icon,
      title: getDonationCategoryName(fund, i18n.resolvedLanguage ?? "en"),
      description: getDonationCategoryDescription(fund, i18n.resolvedLanguage ?? "en") || t("redesign.campaignIntro"),
      action,
    };
  });

  return (
    <section id="support" className="mx-auto w-[calc(100%-32px)] py-16 pb-[70px] sm:w-[calc(100%-48px)] max-[550px]:py-[42px] max-w-[1160px]" aria-labelledby="campaigns-heading">
      <HomeSectionHeading
        id="campaigns-heading"
        title={t("redesign.campaigns")}
        subtitle={t("redesign.campaignIntro")}
        action={
          <Link className="inline-flex min-h-[46px] w-fit items-center justify-center gap-3 whitespace-nowrap rounded-md border border-primary/40 px-4 py-2.5 text-xs font-bold text-primary transition-colors duration-200 hover:bg-secondary" to={`${prefix}/donation`}>
            {t("redesign.donateNow")} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        }
      />
      {cards.length > 0 ? (
        <HomeCardGrid cards={cards} />
      ) : (
        <p role={fundsStatus === "failed" ? "alert" : "status"} className="text-sm text-muted-foreground">
          {fundsStatus === "failed"
            ? `${t("common:status.error")} ${fundsError ?? ""}`
            : fundsStatus === "succeeded"
              ? t("redesign.noFundsAvailable")
              : t("common:status.loading")}
        </p>
      )}
    </section>
  );
}
