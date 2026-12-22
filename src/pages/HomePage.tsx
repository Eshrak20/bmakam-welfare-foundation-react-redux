import { motion } from "framer-motion";
import { ArrowRight, BookOpen, BrainCircuit, Building2, ChartNoAxesCombined, GraduationCap, HandHeart, Heart, HeartPulse, Lightbulb, Mail, MapPin, Microscope, PackageOpen, Phone, Recycle, Sprout, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import DonationSupport from "../components/donations/DonationSupport";
import ContactForm from "../components/forms/ContactForm";
import HomeCampaigns from "../components/home/HomeCampaigns";
import QuickDonation from "../components/home/QuickDonation";
import { initiativeImages, programImages } from "../data/visuals";
import "./home-campaigns.css";
import "./home.css";

const programIcons = { healthcare: HeartPulse, education: GraduationCap, humanitarian: HandHeart, hr: Users, environment: Recycle, research: Microscope, culture: BookOpen } as const;
const initiativeIcons = { treatment: HeartPulse, hospital: Building2, "hr-institute": Users, "medical-city": ChartNoAxesCombined, resort: Sprout, enterprise: Lightbulb } as const;
const aboutIcons = [Heart, Users, HeartPulse, GraduationCap, HandHeart, Recycle, BookOpen, Sprout, Lightbulb, Microscope];
const missionItems = ["mission1", "mission2", "mission3", "mission4", "mission5", "mission6", "mission7"] as const;
export default function HomePage() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation(["home", "common"]);
  const isBangla = lang === "bn";
  const programs = useAppSelector((state) => state.programs.data) || [];
  const initiatives = useAppSelector((state) => state.initiatives.data) || [];
  const site = useAppSelector((state) => state.site.data);
  const prefix = `/${lang}`;
  const visionText = String(t("home:visionText"));
  const visionPoints = visionText.match(/[^।.]+[।.]/g)?.map((point) => point.trim()) || [visionText];

  return (
    <div className="foundation-home">
      <section className="foundation-hero">
        <div className="home-container foundation-hero__content">
          <div className="foundation-hero__logo-panel">
            <img src="/images/Logobmakamwelfare.jpeg" alt="B-MAKAM Welfare Foundation logo" />
          </div>
          <div className="foundation-hero__copy">
            <p className="foundation-hero__support">{t("home:hero.support")}</p>
            <p className="foundation-hero__initiative">{t("home:hero.initiative")}</p>
            <h1>{t("home:hero.kindness")}</h1>
            <p className="foundation-hero__name">{t("home:hero.title")}</p>
            <p className="foundation-hero__commitment">{t("home:hero.commitment")}</p>
            <div className="foundation-hero__medical-support">
              <p>{t("home:hero.medicalIntro")}</p>
              <p>{t("home:hero.medicalHope")}</p>
              <p>{t("home:hero.medicalPeople")}</p>
              <h2>{t("home:hero.medicalCta")}</h2>
              <p>{t("home:hero.sadaqah")}</p>
              <p>{t("home:hero.socialImpact")}</p>
            </div>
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
      <div className="home-container home-donation-support"><DonationSupport compact heading={t("common:nav.donate")} /></div>
      <section id="programs" className="home-container home-directory" aria-labelledby="programs-heading">
        <div className="home-section-heading">
          <div><p className="home-kicker">B-MAKAM</p><h2 id="programs-heading">{t("home:pages.programs")}</h2><p>{t("home:sections.programs")}</p></div>
        </div>
        <div className="home-directory__grid">
          {programs.map((program, index) => {
            const Icon = programIcons[program.id as keyof typeof programIcons] || BrainCircuit;
            return <DirectoryCard key={program.id} to={`${prefix}/programs/${program.id}`} image={programImages[program.id] || "/images/forest.webp"} Icon={Icon} title={t(`home:${program.titleKey}`)} description={t(`home:${program.descriptionKey}`)} delay={index * 0.06} />;
          })}
        </div>
      </section>
      <section id="initiatives" className="home-directory home-directory--tinted" aria-labelledby="initiatives-heading">
        <div className="home-container">
          <div className="home-section-heading"><div><p className="home-kicker">B-MAKAM</p><h2 id="initiatives-heading">{t("home:pages.initiatives")}</h2><p>{t("home:sections.initiatives")}</p></div></div>
          <div className="home-directory__grid">
            {initiatives.map((initiative, index) => {
              const Icon = initiativeIcons[initiative.id as keyof typeof initiativeIcons] || PackageOpen;
              return <DirectoryCard key={initiative.id} to={`${prefix}/initiatives/${initiative.id}`} image={initiativeImages[initiative.id] || "/images/forest.webp"} Icon={Icon} title={t(`home:${initiative.titleKey}`)} description={t(`home:${initiative.descriptionKey}`)} status={t("home:redesign.proposed")} delay={index * 0.06} />;
            })}
          </div>
        </div>
      </section>
      <section id="about" className="home-about">
        <div className="home-container home-about__inner">
          <div className="home-about__copy">
            <h2>{t("home:sections.about")}</h2>
            <p>{t("home:aboutIntro")}</p>
            <p className="home-about__belief-lead">{t("home:aboutBeliefLead")}</p>
            <p className="home-about__belief-quote">“{t("home:aboutBeliefQuote")}”</p>
            <p>{t("home:aboutCommitment")}</p>
            <p>{t("home:aboutInclusion")}</p>
            <p>{t("home:aboutGoal")}</p>
            <p>{t("home:aboutVision")}</p>
            <a className="home-button home-button--outline" href="#programs">
              {t("common:actions.learn")} <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="home-about__visual">
            <div className="home-about__icon-cloud" aria-hidden="true">
              {aboutIcons.map((Icon, index) => <span className={`home-about__floating-icon home-about__floating-icon--${index + 1}`} key={index}><Icon /></span>)}
            </div>
            <div className="home-about__symbols" aria-label={t("home:sections.support")}>
              <div className="home-about__symbol home-about__symbol--humanity">
                <Heart size={72} strokeWidth={1.35} aria-hidden="true" />
                <strong>{t("home:supportItems.inclusive")}</strong>
                <span>{t("home:hero.commitment")}</span>
              </div>
              <div className="home-about__symbol home-about__symbol--community">
                <Users size={72} strokeWidth={1.35} aria-hidden="true" />
                <strong>{t("home:supportItems.community")}</strong>
                <span>{t("home:aboutInclusion")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="home-purpose home-container" aria-label={`${t("home:visionTitle")} and ${t("home:missionTitle")}`}>
        <article className="home-purpose__vision">
          <p className="home-kicker">OUR VISION</p>
          <h2>{t("home:visionTitle")}</h2>
          <ol className="home-purpose__points">
            {visionPoints.map((point, index) => <li key={`${point}-${index}`}>{point}</li>)}
          </ol>
        </article>
        <article className="home-purpose__mission">
          <p className="home-kicker">OUR MISSION</p>
          <h2>{t("home:missionTitle")}</h2>
          <p className="home-purpose__lead">{t("home:missionLead")}</p>
          <ol>
            {missionItems.map((item) => <li key={item}>{t(`home:${item}`)}</li>)}
          </ol>
        </article>
      </section>
      <section id="contact" className="home-container home-contact" aria-labelledby="home-contact-heading">
        <div className="home-contact__header">
          <p className="home-kicker">B-MAKAM CONTACT</p>
          <h2 id="home-contact-heading">{t("home:pages.contact.title")}</h2>
          <p>{t("home:pages.contact.notice")}</p>
        </div>
        <div className="home-contact__body">
          <div className="home-contact__form">
            <ContactForm />
          </div>
          <aside className="home-contact__info">
            <p className="home-kicker">B-MAKAM</p>
            <h3>{t("home:pages.contact.title")}</h3>
            <p className="home-contact__info-copy">{t("home:hero.commitment")}</p>
            {site && <div className="home-contact__details">
              <a href={`tel:${site.phone}`}><Phone size={18} aria-hidden="true" /><span><small>{t("common:forms.phone")}</small>{site.phone}</span></a>
              <a href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /><span><small>{t("common:forms.email")}</small>{site.email}</span></a>
              <p><MapPin size={18} aria-hidden="true" /><span><small>{isBangla ? "ঠিকানা" : "Location"}</small>{site.address}</span></p>
            </div>}
          </aside>
        </div>
      </section>
      <section id="get-involved" className="home-container home-join">
        <div>
          <h2>{t("home:ctaTitle")}</h2>
          <p>{t("home:ctaText")}</p>
        </div>
        <div className="home-join__actions"><Link className="home-button home-button--gold" to={`${prefix}/donation`}>{t("common:actions.donate")} <ArrowRight size={17} aria-hidden="true" /></Link><Link className="home-button home-button--light" to={`${prefix}/#about`}>About us <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </div>
  );
}

interface DirectoryCardProps {
  to: string;
  image: string;
  Icon: typeof BrainCircuit;
  title: string;
  description: string;
  status?: string;
  delay: number;
}

function DirectoryCard({ to, image, Icon, title, description, status, delay }: DirectoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.012 }}
      whileTap={{ scale: 0.985 }}
    >
      <Link className="directory-card" to={to}>
        <div className="directory-card__image-wrap"><img className="directory-card__image" src={image} alt="" loading="lazy" /></div>
        <span className="directory-card__icon"><Icon size={25} aria-hidden="true" /></span>
        <div>
          {status && <span className="directory-card__status">{status}</span>}
          <span className="directory-card__title"><h3>{title}</h3><ArrowRight size={16} aria-hidden="true" /></span>
          <p>{description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
