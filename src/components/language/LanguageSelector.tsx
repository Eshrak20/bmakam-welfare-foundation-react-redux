import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import ReactCountryFlag from "react-country-flag";
import { languages } from "../../i18n/languages";
import type { LanguageNavigationState } from "../../i18n/languageNavigation";
import { LANGUAGE_ANIMATION_ENABLED } from "./language-animation";

export default function LanguageSelector() {
  const { i18n, t } = useTranslation("common");
  const navigate = useNavigate();
  const location = useLocation();
  const current = languages.find((item) => item.code === i18n.resolvedLanguage) || languages[0];
  const quickLanguages = languages.filter(
    (item) => ["en", "bn", "ar"].includes(item.code) && item.available,
  );

  const selectLanguage = (language: (typeof languages)[number]) => {
    if (!language.available) return;
    const parts = location.pathname.split("/");
    if (parts[1] === language.code) {
      return;
    }

    const viewportCenter = window.innerHeight / 2;
    const visibleSection = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
      .map((section) => ({ section, rect: section.getBoundingClientRect() }))
      .filter(({ rect }) => rect.bottom > 0 && rect.top < window.innerHeight)
      .sort((a, b) =>
        Math.abs((a.rect.top + a.rect.bottom) / 2 - viewportCenter)
        - Math.abs((b.rect.top + b.rect.bottom) / 2 - viewportCenter),
      )[0];
    const navigationState: LanguageNavigationState = {
      languageChange: true,
      showTransition: LANGUAGE_ANIMATION_ENABLED,
      scrollY: window.scrollY,
      anchor: visibleSection
        ? { id: visibleSection.section.id, top: visibleSection.rect.top }
        : null,
    };
    i18n.changeLanguage(language.code);
    localStorage.setItem("bmakam_language", language.code);
    if (languages.some((item) => item.code === parts[1])) parts[1] = language.code;
    navigate(
      { pathname: parts.join("/") || `/${language.code}`, search: location.search, hash: location.hash },
      { state: navigationState },
    );
  };

  return (
    <div className="flex-none">
      <div className="flex items-center gap-[5px] max-[900px]:gap-[7px] max-[480px]:gap-1 max-[350px]:gap-0.5" role="group" aria-label={t("language.select")}>
        {quickLanguages.map((language) => (
          <button
            key={language.code}
            type="button"
            aria-label={`${language.englishName} (${language.nativeName})`}
            aria-pressed={language.code === current.code}
            title={language.englishName}
            onClick={() => selectLanguage(language)}
            className="inline-flex min-h-10 items-center justify-center gap-[7px] whitespace-nowrap rounded-md border border-border bg-card px-[9px] text-[.82rem] font-bold text-secondary-foreground transition hover:border-secondary-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-secondary-foreground aria-pressed:bg-secondary max-[900px]:min-h-9 max-[900px]:gap-[5px] max-[900px]:border-transparent max-[900px]:bg-transparent max-[900px]:px-1.5 max-[480px]:gap-[3px] max-[480px]:px-1 max-[350px]:gap-[3px] max-[350px]:px-[3px]"
          >
            <ReactCountryFlag
              countryCode={language.country}
              svg
              aria-hidden="true"
              className="block h-[15px] w-5 flex-none rounded-[2px] object-contain max-[900px]:h-[13px] max-[900px]:w-[19px] max-[480px]:h-3 max-[480px]:w-[17px] max-[350px]:h-[11px] max-[350px]:w-[15px]"
            />
            <span className="text-[.75rem] leading-none max-[480px]:text-[.66rem] max-[350px]:text-[.56rem]">{language.nativeName}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
