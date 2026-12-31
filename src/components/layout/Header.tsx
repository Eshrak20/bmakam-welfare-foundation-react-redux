import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import { localizedSectionTitle } from "../../features/sections/sectionLocalization";
import type { SectionLanguage } from "../../features/sections/sectionsTypes";
import LanguageSelector from "../language/LanguageSelector";
import InstallAppButton from "./InstallAppButton";

interface HeaderLink {
  label: string;
  to: string;
}

const socialIcons: Record<string, IconType> = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  telegram: FaTelegram,
  tiktok: FaTiktok,
  whatsapp: FaWhatsapp,
  twitter: FaXTwitter,
  x: FaXTwitter,
  youtube: FaYoutube,
};

export default function Header() {
  const { lang = "en" } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const wasOpen = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sectionState = useAppSelector((state) => state.sections.list);
  const language: SectionLanguage = lang === "bn" || lang === "ar" ? lang : "en";
  const isBangla = language === "bn";
  const prefix = `/${lang}`;
  const common = isBangla
    ? {
        home: "হোম",
        about: "আমাদের পরিচিতি",
        media: "আমাদের কথা",
        treatmentCases: "চিকিৎসা বিবরণী",
        donation: "অনুদান",
        visionMission: "আমাদের মিশন and ভিশন",
        contact: "যোগাযোগ",
        menu: "মেনু",
        navigation: "নেভিগেশন",
        close: "মেনু বন্ধ করুন",
        contactSupport: "যোগাযোগ করুন",
        welfare: "বি-মাকাম ওয়েলফেয়ার",
      }
      : {
          home: "Home",
          about: "About Us",
          media: "Our Activities",
          treatmentCases: "Treatment Cases",
          donation: "Donate",
          visionMission: "Vision & Mission",
          contact: "Contact",
          menu: "Menu",
          navigation: "Navigation",
          close: "Close menu",
          contactSupport: "Contact Support",
          welfare: language === "ar" ? "ب-مقام للرعاية الاجتماعية" : "B-MAKAM Welfare",
        };

  const sectionLinks: HeaderLink[] = (sectionState.data ?? [])
    .filter((section) => section.show_on_home !== false)
    .map((section) => ({
      label: localizedSectionTitle(section, language),
      to: `${prefix}/#section-${section.slug}`,
    }));

  const navItems: HeaderLink[] = [
    { label: common.home, to: `${prefix}/#home` },
    { label: common.about, to: `${prefix}/#about` },
    { label: common.media, to: `${prefix}/#media` },
    ...sectionLinks,
    { label: common.visionMission, to: `${prefix}/#vision-mission` },
    { label: common.treatmentCases, to: `${prefix}/#treatment-cases` },
    { label: common.donation, to: `${prefix}/#donation-support` },
    { label: common.contact, to: `${prefix}/#contact` },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 24);
      if (currentScrollY < 50 || currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && wasOpen.current) menuButtonRef.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);

  const footer = useAppSelector((state) => state.site.data?.footer ?? null);
  const phone = useAppSelector((state) => state.site.data?.phone ?? "");
  const socialLinks = footer?.socialLinks ?? [];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            aria-label={common.close}
            className="fixed inset-0 z-[60] cursor-default bg-black/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.header
        className={`sticky top-0 z-[70] w-full border-b border-border/80 text-primary transition-colors duration-300 ${isScrolled || isOpen
            ? "bg-background/95 shadow-md backdrop-blur-xl"
            : "bg-background/90 backdrop-blur-md"
          }`}
        animate={{ y: isVisible || isOpen ? 0 : "-110%" }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="mx-auto grid w-[calc(100%-32px)] grid-cols-[minmax(0,1fr)_auto] grid-rows-[52px_44px] items-center gap-x-3 gap-y-1 py-2 sm:h-[72px] sm:w-[calc(100%-48px)] sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:grid-rows-1 sm:gap-5 sm:py-0 lg:max-w-[1160px]">
          <Link
            to={`${prefix}/#home`}
            className="col-start-1 row-start-1 flex min-w-0 items-center"
            aria-label={common.home}
            onClick={() => setIsOpen(false)}
          >
            <img
              className="block h-[58px] w-[116px] flex-none object-contain max-[480px]:h-[50px] max-[480px]:w-[78px]"
              src="/images/Logobmakamwelfare.jpeg"
              alt={lang === "bn" ? "বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশন" : "B-MAKAM Welfare Foundation"}
            />
          </Link>

          <div className="col-span-2 row-start-2 flex w-full items-center gap-1 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:w-auto sm:gap-2">
            <div className="min-w-0 flex-1 sm:flex-none">
              <LanguageSelector />
            </div>
            <InstallAppButton />
          </div>

          <motion.button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-navigation-drawer"
            aria-label={isOpen ? common.close : common.menu}
            onClick={() => setIsOpen((open) => !open)}
            whileTap={{ scale: 0.96 }}
            className="col-start-2 row-start-1 inline-flex min-h-11 items-center gap-2 justify-self-end rounded-full border border-primary/15 bg-primary/5 px-3 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:col-start-3 sm:px-4"
          >
            <span className="hidden text-base font-black uppercase tracking-[.18em] sm:inline">
              {common.menu}
            </span>
            <span className="relative grid size-5 place-items-center" aria-hidden="true">
              <Menu
                size={21}
                className={`absolute transition-all duration-200 ${isOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
              />
              <X
                size={21}
                className={`absolute transition-all duration-200 ${isOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
              />
            </span>
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            id="site-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={common.navigation}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className="fixed inset-y-0 right-0 z-[80] flex h-dvh w-full max-w-[450px] flex-col overflow-y-auto border-l border-border bg-background text-primary shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10">
              <span className="text-lg font-black uppercase tracking-[.28em] text-primary">
                {common.navigation}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={common.close}
                className="grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex-1 px-6 py-4 sm:px-10" aria-label={common.navigation}>
              <ul className="divide-y divide-border/70">
                {navItems.map((item, index) => (
                  <motion.li
                    key={`${item.to}-${item.label}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(index * 0.035, 0.28) }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setIsOpen(false)}
                      className="group flex min-h-[62px] items-center justify-between gap-4 py-3 text-[clamp(1.45rem,6vw,2rem)] font-light tracking-tight text-primary/75 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        size={22}
                        aria-hidden="true"
                        className="flex-none -translate-x-2 text-warning opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto border-t border-border bg-secondary/40 px-6 py-6 sm:px-10">
              <Link
                to={`${prefix}/#bmakam-welfare`}
                onClick={() => setIsOpen(false)}
                className="mb-6 flex min-h-14 items-center justify-between gap-3 rounded-xl border border-primary/15 bg-background px-4 py-3 font-bold text-primary shadow-sm transition hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {common.welfare}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              {socialLinks.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2" aria-label={isBangla ? "সামাজিক মাধ্যম" : "Social media"}>
                  {socialLinks.map((social) => (
                    <a
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label || social.platform}
                      className="grid size-10 place-items-center rounded-lg border border-border bg-background text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <SocialIcon platform={social.platform} />
                    </a>
                  ))}
                </div>
              )}
              <Link
                to={`${prefix}/#contact`}
                onClick={() => setIsOpen(false)}
                className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 py-4 text-xs font-black uppercase tracking-[.15em] text-primary-foreground transition hover:bg-primary/90"
              >
                <Phone size={17} aria-hidden="true" />
                {common.contactSupport}
                {phone && <span className="sr-only">{phone}</span>}
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  const normalized = platform.toLowerCase();
  const iconKey = Object.keys(socialIcons).find((key) => normalized.includes(key));
  const Icon = iconKey ? socialIcons[iconKey] : null;
  if (Icon) return <Icon size={18} aria-hidden="true" />;
  return <ExternalLink size={17} aria-hidden="true" />;
}
