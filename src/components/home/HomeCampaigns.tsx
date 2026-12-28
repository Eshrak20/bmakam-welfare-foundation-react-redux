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
      <HomeCardGrid cards={cards} />
    </section>
  );
}
