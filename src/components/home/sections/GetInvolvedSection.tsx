
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface GetInvolvedSectionProps {
  prefix: string;
}

export default function GetInvolvedSection({
  prefix,
}: GetInvolvedSectionProps) {
  const { t } = useTranslation(["home", "common"]);

  return (
    <section
      id="get-involved"
      className="home-container home-join"
    >
      <div className="max-w-2xl">
        <h2>{t("home:ctaTitle")}</h2>

        <p>{t("home:ctaText")}</p>
      </div>

      <div className="home-join__actions">
        <Link
          className="home-button home-button--gold"
          to={`${prefix}/donation`}
        >
          {t("common:actions.donate")}

          <ArrowRight size={17} aria-hidden="true" />
        </Link>

        <Link
          className="home-button home-button--light"
          to={`${prefix}#about`}
        >
          {t("home:pages.about", {
            defaultValue: "About us",
          })}

          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
