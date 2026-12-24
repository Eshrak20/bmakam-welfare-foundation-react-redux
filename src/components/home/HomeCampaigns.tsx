import { ArrowRight, BookOpen, Heart, PackageOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import { campaignImages } from "../../data/visuals";
import HomeCardGrid from "./HomeCardGrid";
import HomeSectionHeading from "./HomeSectionHeading";

const featured = [
  { id: "general", Icon: Heart },
  { id: "education", Icon: BookOpen },
  { id: "relief", Icon: PackageOpen },
] as const;

export default function HomeCampaigns({ prefix }: { prefix: string }) {
  const { t } = useTranslation("home");
  const funds = useAppSelector((state) => state.donations.data);
  const cards = featured.map(({ id, Icon }) => {
    const fund = funds?.find((item) => item.id === id);
    const titleKey = fund?.titleKey ?? `donations.${id}.title`;
    const descriptionKey = fund?.descriptionKey ?? `donations.${id}.description`;
    const action = t("redesign.supportFund");
    return {
      id,
      to: `${prefix}/donation/${id}`,
      image: campaignImages[id],
      Icon,
      title: t(titleKey),
      description: t(descriptionKey),
      action,
    };
  });

  return (
    <section id="support" className="home-campaigns home-container" aria-labelledby="campaigns-heading">
      <HomeSectionHeading
        id="campaigns-heading"
        title={t("redesign.campaigns")}
        subtitle={t("redesign.campaignIntro")}
        action={
          <Link className="home-button home-button--outline" to={`${prefix}/donation`}>
            {t("redesign.donateNow")} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        }
      />
      <HomeCardGrid cards={cards} />
    </section>
  );
}
