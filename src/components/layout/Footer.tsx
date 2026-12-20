import { Globe, HandHeart, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import "./Footer.css";
import "./FooterResponsive.css";

const copyrightYear = new Date().getFullYear();

function SocialIcon({ platform }: { platform: "facebook" | "youtube" }) {
  if (platform === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.021 10.125 11.878v-8.398H7.078v-3.48h3.047V9.419c0-3.025 1.792-4.698 4.533-4.698 1.312 0 2.686.235 2.686.235v2.973h-1.513c-1.491 0-1.956.93-1.956 1.93v2.322h3.328l-.532 3.48h-2.796v8.398C19.612 23.094 24 18.092 24 12.073Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export default function Footer() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation("common");
  const site = useAppSelector((state) => state.site.data);
  const isBangla = lang === "bn";

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand-column">
          {site && (
            <>
              <Link to={`/${lang}/`} className="site-footer__brand">
                <img
                  src={site.footer.logo}
                  alt=""
                  className="site-footer__logo"
                />
                <span className="site-footer__brand-text">
                  <span className="site-footer__name">{isBangla ? site.nameBn : site.name}</span>
                  <span className="site-footer__tagline">{isBangla ? site.taglineBn : site.tagline}</span>
                </span>
              </Link>
              <p className="site-footer__about">
                {isBangla ? site.footer.aboutBn : site.footer.about}
              </p>
              <div className="site-footer__mission">
                <h3 className="site-footer__mission-title">
                  <HandHeart size={17} aria-hidden="true" />
                  {t("footer.mission")}
                </h3>
                <p className="site-footer__mission-copy">
                  {isBangla ? site.footer.missionBn : site.footer.mission}
                </p>
              </div>
              <div className="site-footer__social">
                <span className="site-footer__social-heading">{t("footer.follow")}</span>
                {site.footer.socialLinks.map(({ platform, url }) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={platform === "facebook" ? "Facebook" : "YouTube"}
                    className="site-footer__social-link"
                  >
                    <SocialIcon platform={platform} />
                  </a>
                ))}
              </div>
            </>
          )}
          {site && (
            <Link
              to={`/${lang}/donation`}
              className="site-footer__donate"
            >
              <HandHeart size={17} aria-hidden="true" />
              {t("footer.donate")}
            </Link>
          )}
        </div>
        <div className="site-footer__column">
          <h3 className="font-bold">{t("footer.contact")}</h3>
          {site && (
            <div className="site-footer__contact">
              <a href={`tel:${site.phone}`}>
                <Phone size={17} aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail size={17} aria-hidden="true" />
                <span>{site.email}</span>
              </a>
              <p>
                <MapPin size={17} aria-hidden="true" />
                <span>{site.address}</span>
              </p>
              <a href={site.website} target="_blank" rel="noreferrer">
                <Globe size={17} aria-hidden="true" />
                <span>{t("footer.visit")}</span>
              </a>
            </div>
          )}
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <p>© {copyrightYear} {site?.name ?? "B-MAKAM Welfare Foundation"}. {t("footer.rights")}</p>
          <div className="site-footer__legal">
            <Link to={`/${lang}/privacy`}>{t("nav.home") === "Home" ? "Privacy Policy" : "গোপনীয়তা নীতি"}</Link>
            <Link to={`/${lang}/terms`}>{t("nav.home") === "Home" ? "Terms & Conditions" : "শর্তাবলি"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
