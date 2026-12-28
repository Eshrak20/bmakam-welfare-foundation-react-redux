import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import LanguageSelector from "../language/LanguageSelector";
import ContactPageLink from "./ContactPageLink";

export default function Header() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation("common");
  const prefix = `/${lang}`;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 text-primary backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-[min(1220px,calc(100%-48px))] items-center justify-between gap-4 max-[480px]:min-h-[62px] max-[480px]:w-[calc(100%-20px)] max-[480px]:gap-1.5 max-[350px]:w-[calc(100%-16px)] max-[350px]:gap-[3px]">
        <Link to={`${prefix}/`} className="flex-none">
          <img className="block h-[60px] w-[116px] object-contain max-[480px]:h-[50px] max-[480px]:w-[74px] max-[350px]:w-14" src="/images/Logobmakamwelfare.jpeg" alt={lang === "bn" ? "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন" : "B-MAKAM Welfare Foundation"} />
        </Link>
        <div className="flex items-center gap-2 max-[480px]:gap-[7px] max-[350px]:gap-1">
          <LanguageSelector />
          <ContactPageLink className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md border border-border px-[13px] text-[.85rem] font-bold text-primary hover:bg-secondary max-[900px]:hidden" />
          <Link to={`${prefix}/donation`} className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-[13px] text-[.85rem] font-bold text-primary-foreground hover:bg-primary/90 max-[900px]:size-10 max-[900px]:justify-center max-[900px]:p-0 max-[480px]:size-9 max-[350px]:size-[34px]" aria-label={t("nav.donate")} title={t("nav.donate")}>
            <Heart size={16} aria-hidden="true" /><span className="max-[900px]:hidden">{t("nav.donate")}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
