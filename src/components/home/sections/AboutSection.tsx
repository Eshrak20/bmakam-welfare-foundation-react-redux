
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

export default function AboutSection() {
  const { t } = useTranslation(["home", "common"]);
  const { lang = "en" } = useParams<{ lang: string }>();

  return (
    <section id="about" className="home-about">
      <div className="home-container home-about__inner">
        <div className="home-about__copy">
          <p className="home-kicker">
            B-MAKAM WELFARE FOUNDATION
          </p>

          <h2>{t("home:sections.about")}</h2>

          <p>{t("home:aboutIntro")}</p>

          <p className="home-about__belief-lead">
            {t("home:aboutBeliefLead")}
          </p>

          <p className="text-[32px] font-bold leading-[1.5] text-[#b47720] sm:text-[40px] sm:leading-[1.45] [font-family:Georgia,'Noto_Sans_Bengali',serif]">
            “{t("home:aboutBeliefQuote")}”
          </p>

          <p>{t("home:aboutCommitment")}</p>

          <p>{t("home:aboutInclusion")}</p>

          <p>{t("home:aboutGoal")}</p>

          <p>{t("home:aboutVision")}</p>

          <Link
            className="home-button home-button--outline"
            to={`/${lang}#programs`}
          >
            {t("common:actions.learn")}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid min-h-[460px] w-full place-items-center lg:min-h-[560px]">
          <img
            className="block max-h-[600px] w-full max-w-[520px] rounded-2xl border-[12px] border-white object-contain shadow-[0_20px_45px_#315f3d20] sm:max-h-[680px] sm:max-w-[560px] lg:max-w-[600px]"
            src="/images/aboutus.jpeg"
            alt={t("home:aboutRegistration")}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
