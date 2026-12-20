import { ArrowRight, BookOpen, BrainCircuit, Building2, ChartNoAxesCombined, GraduationCap, HandHeart, Heart, HeartPulse, Leaf, Lightbulb, Microscope, PackageOpen, Recycle, ShieldCheck, Sprout, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import HomeCampaigns from "../components/home/HomeCampaigns";
import QuickDonation from "../components/home/QuickDonation";
import "./home.css";
import "./home-campaigns.css";

const values = [
  { Icon: ShieldCheck, key: "trust" },
  { Icon: BookOpen, key: "community" },
  { Icon: Leaf, key: "sustainable" },
  { Icon: Heart, key: "inclusive" },
];

const programIcons = { healthcare: HeartPulse, education: GraduationCap, humanitarian: HandHeart, hr: Users, environment: Recycle, research: Microscope, culture: BookOpen } as const;
const initiativeIcons = { treatment: HeartPulse, hospital: Building2, "hr-institute": Users, "medical-city": ChartNoAxesCombined, resort: Sprout, enterprise: Lightbulb } as const;
const programImages: Record<string, string> = {
  healthcare: "https://images.unsplash.com/photo-1655913197692-012897652d13?auto=format&fit=crop&w=1200&q=80",
  education: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
  humanitarian: "https://images.unsplash.com/photo-1581579185169-3e6b5d2d8b4c?auto=format&fit=crop&w=1200&q=80",
  hr: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  environment: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1200&q=80",
  research: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  culture: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80",
};

export default function HomePage() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation(["home", "common"]);
  const programs = useAppSelector((state) => state.programs.data) || [];
  const initiatives = useAppSelector((state) => state.initiatives.data) || [];
  const prefix = `/${lang}`;

  return (
    <div className="foundation-home">
      <section className="foundation-hero">
        <div className="home-container foundation-hero__content">
          <div className="foundation-hero__logo-panel">
            <img src="/images/Logobmakamwelfare.jpeg" alt="B-MAKAM Welfare Foundation logo" />
          </div>
          <div className="foundation-hero__copy">
            <p className="foundation-hero__brand">{t("home:hero.title")}</p>
            <h1>{t("home:redesign.heroFirst")} <em>{t("home:redesign.heroSecond")}</em></h1>
            <p className="foundation-hero__mission">{t("home:hero.mission")}</p>
            <div className="foundation-hero__actions">
            <Link className="home-button home-button--gold" to={`${prefix}/donation`}>
              {t("common:actions.donate")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="home-button home-button--light" href="#programs">{t("home:pages.programs")}</a>
            </div>
          </div>
        </div>
      </section>
      <div className="home-container home-giving"><QuickDonation prefix={prefix} /></div>
      <HomeCampaigns prefix={prefix} />
      <section id="programs" className="home-container home-directory" aria-labelledby="programs-heading">
        <div className="home-section-heading">
          <div><p className="home-kicker">B-MAKAM</p><h2 id="programs-heading">{t("home:pages.programs")}</h2><p>{t("home:sections.programs")}</p></div>
        </div>
        <div className="home-directory__grid">
          {programs.map((program) => {
            const Icon = programIcons[program.id as keyof typeof programIcons] || BrainCircuit;
            return <article className="directory-card" key={program.id}><img className="directory-card__image" src={programImages[program.id]} alt="" loading="lazy" /><span className="directory-card__icon"><Icon size={25} aria-hidden="true" /></span><div><Link className="directory-card__title" to={`${prefix}/programs/${program.id}`}><h3>{t(`home:${program.titleKey}`)}</h3><ArrowRight size={16} aria-hidden="true" /></Link><p>{t(`home:${program.descriptionKey}`)}</p></div></article>;
          })}
        </div>
      </section>
      <section id="initiatives" className="home-directory home-directory--tinted" aria-labelledby="initiatives-heading">
        <div className="home-container">
          <div className="home-section-heading"><div><p className="home-kicker">B-MAKAM</p><h2 id="initiatives-heading">{t("home:pages.initiatives")}</h2><p>{t("home:sections.initiatives")}</p></div></div>
          <div className="home-directory__grid">
            {initiatives.map((initiative) => {
              const Icon = initiativeIcons[initiative.id as keyof typeof initiativeIcons] || PackageOpen;
              return <article className="directory-card" key={initiative.id}><span className="directory-card__icon"><Icon size={25} aria-hidden="true" /></span><div><span className="directory-card__status">{t("home:redesign.proposed")}</span><Link className="directory-card__title" to={`${prefix}/initiatives/${initiative.id}`}><h3>{t(`home:${initiative.titleKey}`)}</h3><ArrowRight size={16} aria-hidden="true" /></Link><p>{t(`home:${initiative.descriptionKey}`)}</p></div></article>;
            })}
          </div>
        </div>
      </section>
      <section className="home-about">
        <div className="home-container home-about__inner">
          <div>
            <h2>{t("home:sections.about")}</h2>
            <p>{t("home:aboutText")}</p>
            <a className="home-button home-button--outline" href="#programs">
              {t("common:actions.learn")} <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="home-values">
            {values.map(({ Icon, key }) => (
              <li key={key}><Icon size={24} aria-hidden="true" />{t(`home:supportItems.${key}`)}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="home-container home-join">
        <div>
          <h2>{t("home:ctaTitle")}</h2>
          <p>{t("home:ctaText")}</p>
        </div>
        <div className="home-join__actions"><Link className="home-button home-button--gold" to={`${prefix}/donation`}>{t("common:actions.donate")} <ArrowRight size={17} aria-hidden="true" /></Link><Link className="home-button home-button--light" to={`${prefix}/portfolio`}>Full portfolio <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </div>
  );
}
