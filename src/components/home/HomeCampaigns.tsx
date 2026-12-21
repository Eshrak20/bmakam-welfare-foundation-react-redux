import { ArrowRight, BookOpen, Heart, PackageOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppSelector } from "../../app/hooks";
import { campaignImages } from "../../data/visuals";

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
          {t("redesign.donateNow")} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="home-campaigns__grid">
        {featured.map(({ id, Icon }) => {
          const fund = funds?.find((item) => item.id === id);
          return (
            <motion.article className="campaign-card" key={id} whileHover={{ y: -9, scale: 1.015 }} whileTap={{ scale: .985 }} transition={{ type: "spring", stiffness: 320, damping: 24 }}>
              <div className="campaign-card__media"><img src={campaignImages[id]} alt="" loading="lazy" /><span aria-hidden="true"><Icon size={42} strokeWidth={1.5} /></span></div>
              <div className="campaign-card__body">
                <span className="campaign-card__icon"><Icon size={20} aria-hidden="true" /></span>
                <h3>{t(fund?.titleKey ?? `donations.${id}.title`)}</h3>
                <p>{t(fund?.descriptionKey ?? `donations.${id}.description`)}</p>
                <span className="campaign-card__link">{t("redesign.supportFund")} <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
              <Link className="campaign-card__overlay-link" to={`${prefix}/donation?fund=${id}`} aria-label={`${t("redesign.supportFund")}: ${t(fund?.titleKey ?? `donations.${id}.title`)}`} />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
