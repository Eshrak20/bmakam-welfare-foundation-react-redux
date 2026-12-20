import { ArrowRight, BookOpen, Heart, PackageOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const featured = [
  { id: "general", Icon: Heart },
  { id: "education", Icon: BookOpen },
  { id: "relief", Icon: PackageOpen },
] as const;

export default function HomeCampaigns({ prefix }: { prefix: string }) {
  const { t } = useTranslation("home");
  const funds = useAppSelector((state) => state.donations.data);

  return (
    <section className="home-campaigns home-container" aria-labelledby="campaigns-heading">
      <div className="home-section-heading">
        <div>
          <h2 id="campaigns-heading">{t("redesign.campaigns")}</h2>
          <p>{t("redesign.campaignIntro")}</p>
        </div>
        <Link className="home-button home-button--outline" to={`${prefix}/donation`}>
          {t("redesign.allFunds")} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="home-campaigns__grid">
        {featured.map(({ id, Icon }) => {
          const fund = funds?.find((item) => item.id === id);
          return (
            <article className="campaign-card" key={id}>
              <div className="campaign-card__media" aria-hidden="true"><Icon size={44} strokeWidth={1.5} /></div>
              <div className="campaign-card__body">
                <span className="campaign-card__icon"><Icon size={20} aria-hidden="true" /></span>
                <h3>{t(fund?.titleKey ?? `donations.${id}.title`)}</h3>
                <p>{t(fund?.descriptionKey ?? `donations.${id}.description`)}</p>
                <Link className="campaign-card__link" to={`${prefix}/donation?fund=${id}`}>
                  {t("redesign.supportFund")} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
