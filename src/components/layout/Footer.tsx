import {
  ArrowUpRight,
  HandHeart,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import type { IconType } from "react-icons";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  Link,
  useLocation,
  useParams,
} from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchFooter } from "../../features/footer/footerSlice";
import RichText from "../rich-text/RichText";
import ContactPageLink from "./ContactPageLink";
import "./Footer.css";
import "./FooterResponsive.css";

const copyrightYear = new Date().getFullYear();

const approvedSocialIcons: Record<string, IconType> = {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
};

function SocialIcon({
  platform,
  icon,
  allowPlatformFallback = true,
}: {
  platform: string;
  icon?: string | null;
  allowPlatformFallback?: boolean;
}) {
  const ApprovedIcon = icon ? approvedSocialIcons[icon] : undefined;
  if (ApprovedIcon) return <ApprovedIcon size={18} aria-hidden="true" />;
  if (!allowPlatformFallback) {
    return <span className="site-footer__social-mark" aria-hidden="true">•</span>;
  }

  if (platform === "whatsapp")
    return <MessageCircle size={18} aria-hidden="true" />;

  if (platform === "telegram")
    return <Send size={18} aria-hidden="true" />;

  if (platform === "tiktok")
    return <Music2 size={18} aria-hidden="true" />;

  const marks: Record<string, string> = {
    facebook: "f",
    instagram: "◎",
    linkedin: "in",
    youtube: "▶",
    twitter: "𝕏",
    x: "𝕏",
    threads: "@",
  };

  return (
    <span
      className={`site-footer__social-mark site-footer__social-mark--${platform}`}
      aria-hidden="true"
    >
      {marks[platform] ?? "•"}
    </span>
  );
}

export default function Footer() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation(["common", "home"]);
  const { pathname } = useLocation();

  const site = useAppSelector((state) => state.site.data);
  const footer = useAppSelector((state) => state.footer);
  const dispatch = useAppDispatch();
  const isBangla = lang === "bn";
  const isArabic = lang === "ar";

  useEffect(() => {
    if (footer.status === "idle") void dispatch(fetchFooter());
  }, [dispatch, footer.status]);

  const localize = (en: string | null, bn: string | null, ar: string | null) =>
    (isBangla ? bn : isArabic ? ar : en) || en || "";
  const apiAddresses = footer.data?.addresses ?? [];
  const apiSocialLinks = footer.data?.social_media ?? [];
  const about = footer.data?.content
    ? localize(
      footer.data.content.long_description_en,
      footer.data.content.long_description_bn,
      footer.data.content.long_description_ar,
    ) || (isBangla ? site?.footer.aboutBn : site?.footer.about)
    : isBangla ? site?.footer.aboutBn : site?.footer.about;
  const mission = footer.data?.content
    ? localize(
      footer.data.content.highlighted_description_en,
      footer.data.content.highlighted_description_bn,
      footer.data.content.highlighted_description_ar,
    ) || (isBangla ? site?.footer.missionBn : site?.footer.mission)
    : isBangla ? site?.footer.missionBn : site?.footer.mission;
  const socialLinks = apiSocialLinks.length
    ? apiSocialLinks
      .filter(({ url }) => url)
      .map(({ icon, platform, url }) => ({
        icon,
        platform: platform.toLowerCase(),
        label: platform,
        url,
        allowPlatformFallback: false,
      }))
    : (site?.footer.socialLinks ?? [])
      .filter(({ url }) => url)
      .map((link) => ({ ...link, icon: null, allowPlatformFallback: true }));

  const donationPath = `/${lang}/donation`;
  const quickLinks = [
    { label: t("common:nav.home"), path: `/${lang}/` },
    { label: t("home:pages.programs"), path: `/${lang}/#programs` },
    { label: t("home:pages.initiatives"), path: `/${lang}/#initiatives` },
    { label: t("home:sections.about"), path: `/${lang}/#about` },
    { label: t("home:pages.contact.title"), path: `/${lang}/#contact` },
    { label: t("common:nav.donate"), path: donationPath },
  ];

  // Scroll smoothly if already on the donation page
  const handleDonationClick = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    // Preserve opening links in a new tab
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (pathname.replace(/\/+$/, "") === donationPath) {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="site-footer">
      {/* Main Footer */}
      <div
        className="
          site-footer__main
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-[1.4fr_0.8fr_1.1fr]
        "
        style={{
          alignItems: "start",
          gap: "28px",
        }}
      >
        {/* Brand Column */}
        <div
          className="
            site-footer__brand-column
            min-w-0 sm:col-span-2 lg:col-span-1
          "
        >
          {site && (
            <>
              {/* Brand Logo */}
              <Link
                to={`/${lang}/`}
                className="site-footer__brand"
              >
                <img
                  src={site.footer.logo}
                  alt=""
                  className="site-footer__logo"
                />

                <span className="site-footer__brand-text">
                  <span className="site-footer__name">
                    {isBangla ? site.nameBn : site.name}
                  </span>

                  <span className="site-footer__tagline">
                    {isBangla
                      ? site.taglineBn
                      : site.tagline}
                  </span>
                </span>
              </Link>
            </>
          )}

          {/* About Foundation */}
          {about && <RichText content={about} className="site-footer__about" />}

          {/* Mission */}
          {mission && (
            <div className="site-footer__mission">
              <RichText content={mission} className="site-footer__mission-copy site-footer__vision-quote" />
            </div>
          )}

          {socialLinks.length > 0 && (
            <div className="site-footer__social site-footer__brand-social">
              <span className="site-footer__social-heading">
                {isBangla
                  ? site?.footer.socialHeadingBn ?? t("common:footer.follow")
                  : site?.footer.socialHeading ?? t("common:footer.follow")}
              </span>
              <div className="site-footer__social-grid">
                {socialLinks.map(({ allowPlatformFallback, icon, platform, label, url }) => (
                  <a key={`${platform}-${url}`} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="site-footer__social-link">
                    <SocialIcon
                      platform={platform}
                      icon={icon}
                      allowPlatformFallback={allowPlatformFallback}
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
          {footer.error && <p role="status" className="site-footer__about">{footer.error}</p>}
        </div>

        {/* Quick Links */}
        <div
          className="site-footer__column min-w-0"
          style={{
            alignSelf: "start",
            height: "auto",
            minHeight: 0,
            background: "transparent",
            border: "none",
            padding: 0,
          }}
        >
          <h3 className="font-bold">
            {t("footer.links")}
          </h3>

          <nav
            className="site-footer__links"
            aria-label={t("footer.links")}
          >
            {quickLinks.map(({ path, label }) => <Link key={path} to={path}>{label}</Link>)}
          </nav>
        </div>

        {/* Contact Column */}
        <div
          className="site-footer__column min-w-0"
          style={{
            alignSelf: "start",
            height: "auto",
            minHeight: 0,
            background: "transparent",
            border: "none",
            padding: 0,
          }}
        >
          <h3 className="font-bold">
            {t("footer.contact")}
          </h3>

          {(site || apiAddresses.length > 0) && (
            <>
              {/* Contact Information */}
              <div className="site-footer__contact">
                {apiAddresses.length > 0
                  ? apiAddresses.map((address) => {
                    const localizedAddress = localize(
                      address.address_en,
                      address.address_bn,
                      address.address_ar,
                    );
                    return (
                      <div key={address.id}>
                        {address.label && <strong>{address.label}</strong>}
                        {address.phone && (
                          <a href={`tel:${address.phone}`}>
                            <Phone size={17} aria-hidden="true" />
                            <span>{address.phone}</span>
                          </a>
                        )}
                        {address.email && (
                          <a href={`mailto:${address.email}`}>
                            <Mail size={17} aria-hidden="true" />
                            <span>{address.email}</span>
                          </a>
                        )}
                        <div className="site-footer__contact-address">
                          <MapPin size={17} aria-hidden="true" />
                          <div className="site-footer__contact-address-copy">
                            {localizedAddress && <RichText content={localizedAddress} />}
                          </div>
                        </div>
                      </div>
                    );
                  })
                  : site ? (
                    <>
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
                    </>
                  ) : null}
              </div>

              <ContactPageLink className="site-footer__contact-form-link" />

              {/* Fully Clickable Donation Card */}
              <Link
                to={donationPath}
                onClick={handleDonationClick}
                className="
                  group transition-all duration-300
                  hover:-translate-y-1
                  hover:brightness-110
                  hover:shadow-xl
                  active:scale-[0.98]
                "
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  width: "100%",
                  boxSizing: "border-box",
                  marginTop: "24px",
                  padding: "18px",
                  borderRadius: "16px",
                  border: "1px solid rgba(245, 213, 140, 0.4)",
                  background:
                    "linear-gradient(135deg, #1e5946, #174b3b)",
                  boxShadow:
                    "0 6px 20px rgba(0, 0, 0, 0.12)",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                {/* Donation Heading */}
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  {/* Icon */}
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "48px",
                      height: "48px",
                      flexShrink: 0,
                      borderRadius: "12px",
                      backgroundColor:
                        "rgba(245, 213, 140, 0.15)",
                      color: "#F5D58C",
                    }}
                  >
                    <HandHeart
                      size={25}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Donation Content */}
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      minWidth: 0,
                    }}
                  >
                    <strong
                      style={{
                        color: "#FFFFFF",
                        fontSize: "15px",
                        fontWeight: 700,
                        lineHeight: 1.4,
                      }}
                    >
                      {isBangla
                        ? "পরিবর্তনের অংশ হোন"
                        : "Make a Difference"}
                    </strong>

                    <span
                      style={{
                        color: "#D2E5DB",
                        fontSize: "13px",
                        lineHeight: 1.6,
                      }}
                    >
                      {isBangla
                        ? "আপনার সহযোগিতা বদলে দিতে পারে জীবন।"
                        : "Your kindness can transform lives."}
                    </span>
                  </span>
                </span>

                {/* Visual Donation Button */}
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    background:
                      "linear-gradient(135deg, #F9E4AB, #E8BE63)",
                    color: "#123C2D",
                    fontSize: "14px",
                    fontWeight: 700,
                    boxShadow:
                      "0 4px 12px rgba(232, 190, 99, 0.15)",
                  }}
                >
                  <HandHeart
                    size={19}
                    aria-hidden="true"
                  />

                  {isBangla
                    ? "এখনই দান করুন"
                    : "Donate Now"}

                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />
                </span>
              </Link>
            </>
          )}
        </div>

      </div>

      {/* Copyright and Legal Links */}
      <div className="site-footer__bottom">
        <div
          className="
            site-footer__bottom-inner
            items-center justify-between text-center
            md:flex-row md:text-left
          "
        >
          <p>
            © {copyrightYear}{" "}
            {(isBangla
              ? site?.nameBn
              : site?.name) ??
              "B-MAKAM Welfare Foundation"}
            . {t("footer.rights")}
          </p>

          <div className="site-footer__legal">
            <Link to={`/${lang}/privacy`}>
              {t("home:pages.privacy")}
            </Link>

            <Link to={`/${lang}/terms`}>
              {t("home:pages.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
