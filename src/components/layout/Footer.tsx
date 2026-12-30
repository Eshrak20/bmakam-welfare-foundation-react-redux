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
import { fetchSectionsThunk } from "../../features/sections/sectionsSlice";
import { localizedSectionTitle } from "../../features/sections/sectionLocalization";
import type { SectionLanguage } from "../../features/sections/sectionsTypes";
import RichText from "../rich-text/RichText";
import ContactPageLink from "./ContactPageLink";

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
    return <span className="grid size-5 place-items-center text-base font-extrabold leading-none" aria-hidden="true">•</span>;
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
      className={`grid size-5 place-items-center text-[1.05rem] font-extrabold leading-none ${platform === "linkedin" ? "text-[.85rem] tracking-[-.08em]" : platform === "youtube" ? "text-[.8rem]" : ""}`}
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
  const sections = useAppSelector((state) => state.sections.list);
  const dispatch = useAppDispatch();
  const isBangla = lang === "bn";
  const isArabic = lang === "ar";
  const sectionLanguage: SectionLanguage = isBangla || isArabic ? lang : "en";

  useEffect(() => {
    if (footer.status === "idle") void dispatch(fetchFooter());
  }, [dispatch, footer.status]);

  useEffect(() => {
    if (sections.status === "idle") void dispatch(fetchSectionsThunk());
  }, [dispatch, sections.status]);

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
  const sectionLinks = (sections.data ?? [])
    .filter((section) => section.show_on_home !== false)
    .map((section) => ({
      label: localizedSectionTitle(section, sectionLanguage),
      path: `/${lang}/#section-${section.slug}`,
    }));
  const quickLinks = [
    { label: t("common:nav.home"), path: `/${lang}/` },
    ...sectionLinks,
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
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-primary-foreground">
      {/* Main Footer */}
      <div
        className="relative z-[1] mx-auto grid w-[min(100%-2rem,80rem)] grid-cols-1 items-start gap-7 py-11 pb-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr]"
      >
        {/* Brand Column */}
        <div
          className="
            min-w-0 sm:col-span-2 lg:col-span-1
          "
        >
          {site && (
            <>
              {/* Brand Logo */}
              <Link
                to={`/${lang}/`}
                className="inline-flex items-center gap-4 text-inherit no-underline"
              >
                <img
                  src={site.footer.logo}
                  alt=""
                  className="h-16 w-[5.5rem] flex-none rounded-xl border-2 border-white/25 bg-white object-contain"
                />

                <span className="grid gap-1">
                  <span className="text-lg font-bold leading-[1.35]">
                    {isBangla ? site.nameBn : site.name}
                  </span>

                  <span className="text-sm text-white/70">
                    {isBangla
                      ? site.taglineBn
                      : site.tagline}
                  </span>
                </span>
              </Link>
            </>
          )}

          {/* About Foundation */}
          {about && <RichText content={about} className="mt-5 max-w-[38rem] text-sm leading-[1.8] text-white/80" />}

          {/* Mission */}
          {mission && (
            <div className="mt-5 max-w-[38rem] rounded-xl border border-white/15 bg-white/5 p-4">
              <RichText content={mission} className="mt-2 text-sm font-bold leading-[1.8] text-white/90" />
            </div>
          )}

          {socialLinks.length > 0 && (
            <div className="mt-6 grid gap-[.7rem] border-t border-white/10 pt-5">
              <span className="text-sm font-semibold">
                {isBangla
                  ? site?.footer.socialHeadingBn ?? t("common:footer.follow")
                  : site?.footer.socialHeading ?? t("common:footer.follow")}
              </span>
              <div className="flex flex-wrap gap-[.55rem]">
                {socialLinks.map(({ allowPlatformFallback, icon, platform, label, url }) => (
                  <a key={`${platform}-${url}`} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid size-10 place-items-center rounded-full border border-white/25 text-inherit transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10 [&_svg]:size-[18px]">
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
          {footer.error && <p role="status" className="mt-5 max-w-[38rem] text-sm leading-[1.8] text-white/80">{footer.error}</p>}
        </div>

        {/* Quick Links */}
        <div
          className="min-w-0 self-start"
        >
          <h3 className="font-bold">
            {t("footer.links")}
          </h3>

          <nav
            className="mt-4 grid gap-3.5 text-sm [&_a]:w-fit [&_a]:text-white/80 [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-white"
            aria-label={t("footer.links")}
          >
            {quickLinks.map(({ path, label }) => <Link key={path} to={path}>{label}</Link>)}
          </nav>
        </div>

        {/* Contact Column */}
        <div
          className="min-w-0 self-start"
        >
          <h3 className="font-bold">
            {t("footer.contact")}
          </h3>

          {(site || apiAddresses.length > 0) && (
            <>
              {/* Contact Information */}
              <div className="mt-4 grid gap-3.5 text-sm [&_a]:flex [&_a]:w-fit [&_a]:items-start [&_a]:gap-3 [&_a]:text-white/80 [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-white [&_p]:m-0 [&_p]:flex [&_p]:items-start [&_p]:gap-3 [&_p]:text-white/80 [&_svg]:mt-0.5 [&_svg]:flex-none">
                {apiAddresses.length > 0
                  ? apiAddresses.map((address) => {
                    const localizedAddress = localize(
                      address.address_en,
                      address.address_bn,
                      address.address_ar,
                    );
                    return (
                      <div key={address.id}>
                        {address.label && <strong className="block">{address.label}</strong>}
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
                        <div className="flex items-start gap-3 text-white/80">
                          <MapPin className="mt-0.5 flex-none" size={17} aria-hidden="true" />
                          <div className="min-w-0 [overflow-wrap:anywhere]">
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

              <ContactPageLink className="mt-4 inline-flex items-center gap-2 text-[.9rem] font-bold text-accent underline underline-offset-4" />

              {/* Fully Clickable Donation Card */}
              <Link
                to={donationPath}
                onClick={handleDonationClick}
                className="group mt-6 flex w-full flex-col gap-4 rounded-2xl border border-accent/40 bg-gradient-to-br from-primary to-primary-dark p-[18px] text-inherit no-underline shadow-md transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-xl active:scale-[.98]"
              >
                {/* Donation Heading */}
                <span
                  className="flex items-center gap-3"
                >
                  {/* Icon */}
                  <span
                    className="grid size-12 flex-none place-items-center rounded-xl bg-accent/15 text-accent"
                  >
                    <HandHeart
                      size={25}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Donation Content */}
                  <span
                    className="grid min-w-0 gap-1"
                  >
                    <strong
                      className="text-[15px] font-bold leading-[1.4] text-white"
                    >
                      {isBangla
                        ? "পরিবর্তনের অংশ হোন"
                        : "Make a Difference"}
                    </strong>

                    <span
                      className="text-[13px] leading-[1.6] text-white/80"
                    >
                      {isBangla
                        ? "আপনার সহযোগিতা বদলে দিতে পারে জীবন।"
                        : "Your kindness can transform lives."}
                    </span>
                  </span>
                </span>

                {/* Visual Donation Button */}
                <span
                  className="box-border flex min-h-11 w-full items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-br from-accent to-accent/75 px-4 py-3 text-sm font-bold text-accent-foreground shadow-sm"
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
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </>
          )}
        </div>

      </div>

      {/* Copyright and Legal Links */}
      <div className="border-t border-white/15">
        <div
          className="
            relative z-[1] mx-auto flex w-[min(100%-2rem,80rem)] flex-col gap-3 py-5 text-center text-xs text-white/75
            sm:flex-row sm:items-center sm:justify-between sm:text-left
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

          <div className="flex flex-wrap gap-5 [&_a]:text-inherit [&_a]:no-underline [&_a:hover]:text-white">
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
