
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
      className="mx-auto my-10 flex w-[calc(100%-32px)] flex-col items-start justify-between gap-6 rounded-xl bg-primary p-6 text-primary-foreground sm:my-14 sm:w-[calc(100%-48px)] sm:p-10 lg:max-w-[1160px] lg:flex-row lg:items-center"
    >
      <div className="max-w-2xl">
        <h2 className="text-3xl font-medium leading-tight text-inherit sm:text-5xl [font-family:Georgia,'Noto_Sans_Bengali',serif]">{t("home:ctaTitle")}</h2>

        <p className="mt-3 leading-7 text-primary-foreground/85">{t("home:ctaText")}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          className="inline-flex min-h-[46px] w-fit items-center justify-center gap-3 whitespace-nowrap rounded-md bg-accent px-4 py-2.5 text-xs font-bold text-accent-foreground transition-colors duration-200 hover:bg-accent/85"
          to={`${prefix}/donation`}
        >
          {t("common:actions.donate")}

          <ArrowRight size={17} aria-hidden="true" />
        </Link>

        <Link
          className="inline-flex min-h-[46px] w-fit items-center justify-center gap-3 whitespace-nowrap rounded-md border border-white/50 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-white/20"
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
