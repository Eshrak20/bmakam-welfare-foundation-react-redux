import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import ReactCountryFlag from "react-country-flag";
import { languages } from "../../i18n/languages";
import type { LanguageNavigationState } from "../../i18n/languageNavigation";
import { LANGUAGE_ANIMATION_ENABLED } from "./language-animation";

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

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
      { replace: true, state: navigationState },
    );
  };

  return (
    <div className="w-full sm:w-auto">
      <div className="flex w-full items-center gap-1 sm:w-auto sm:gap-2" role="group" aria-label={t("language.select")}>
        {quickLanguages.map((language) => (
          <button
            key={language.code}
            type="button"
            aria-label={`${language.englishName} (${countryNames.of(language.country) ?? language.country})`}
            aria-pressed={language.code === current.code}
            title={countryNames.of(language.country) ?? language.country}
            onClick={() => selectLanguage(language)}
            className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-card px-1.5 text-[.7rem] font-bold leading-tight text-secondary-foreground transition hover:border-secondary-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-secondary-foreground aria-pressed:bg-secondary sm:min-h-10 sm:flex-none sm:gap-2 sm:whitespace-nowrap sm:px-2.5 sm:text-xs"
          >
            <ReactCountryFlag
              countryCode={language.country}
              svg
              aria-hidden="true"
              style={{ width: "28px", height: "20px" }}
              className="block h-5 w-7 flex-none rounded-[2px] object-contain"
            />
            <span className="min-w-0 text-center">{countryNames.of(language.country) ?? language.country}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
