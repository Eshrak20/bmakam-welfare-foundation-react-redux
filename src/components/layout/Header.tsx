import { Heart, Images } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import LanguageSelector from "../language/LanguageSelector";
import ContactPageLink from "./ContactPageLink";
import "./Header.css";

export default function Header() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation("common");
  const prefix = `/${lang}`;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to={`${prefix}/`} className="site-header__brand">
          <img src="/images/Logobmakamwelfare.jpeg" alt={lang === "bn" ? "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন" : "B-MAKAM Welfare Foundation"} />
        </Link>
        <div className="site-header__actions">
          <LanguageSelector />
          <ContactPageLink className="site-header__contact" />
          <Link to={`${prefix}/media`} className="site-header__media" aria-label={t("nav.media")} title={t("nav.media")}>
            <Images size={16} aria-hidden="true" /><span>{t("nav.media")}</span>
          </Link>
          <Link to={`${prefix}/donation`} className="site-header__donate" aria-label={t("nav.donate")} title={t("nav.donate")}>
            <Heart size={16} aria-hidden="true" /><span>{t("nav.donate")}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
