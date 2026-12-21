import { Heart } from "lucide-react";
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
          <LanguageSelector compact />
          <ContactPageLink className="site-header__contact" />
          <Link to={`${prefix}/donation`} className="site-header__donate">
            <Heart size={16} aria-hidden="true" />{t("nav.donate")}
          </Link>
        </div>
      </div>
    </header>
  );
}
