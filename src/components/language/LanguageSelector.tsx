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
    <div className="language-selector">
      <div className="language-selector__shortcuts" role="group" aria-label={t("language.select")}>
        {quickLanguages.map((language) => (
          <button
            key={language.code}
            type="button"
            aria-label={`${language.englishName} (${language.nativeName})`}
            aria-pressed={language.code === current.code}
            title={language.englishName}
            onClick={() => selectLanguage(language)}
            className="language-selector__shortcut"
          >
            <ReactCountryFlag
              countryCode={language.country}
              svg
              aria-hidden="true"
              className="language-selector__flag"
            />
            <span className="language-selector__name">{language.nativeName}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
