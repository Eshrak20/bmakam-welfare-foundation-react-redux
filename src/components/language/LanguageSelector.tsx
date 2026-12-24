import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import { languages } from "../../i18n/languages";
import type { LanguageNavigationState } from "../../i18n/languageNavigation";
import { LANGUAGE_ANIMATION_ENABLED } from "./language-animation";

export default function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { i18n, t } = useTranslation("common");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const current = languages.find((item) => item.code === i18n.resolvedLanguage) || languages[0];
  const quickLanguages = languages.filter((item) => ["en", "bn", "ar"].includes(item.code));
  const filtered = languages.filter((item) =>
    `${item.englishName} ${item.nativeName}`.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!(event.target instanceof Node) || !root.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const selectLanguage = (language: (typeof languages)[number]) => {
    if (!language.available) return;
    const parts = location.pathname.split("/");
    if (parts[1] === language.code) {
      setOpen(false);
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
    setOpen(false);
  };

  return (
    <div ref={root} className="language-selector relative">
      <div className="flex items-center gap-1.5">
        <div className="language-selector__shortcuts" role="group" aria-label={t("language.select")}>
          {quickLanguages.map((language) => (
            <button key={language.code} type="button"
              aria-label={language.nativeName} aria-pressed={language.code === current.code}
              onClick={() => selectLanguage(language)}
              className="language-selector__shortcut">
              {language.nativeName}
            </button>
          ))}
        </div>
        <div className="language-selector__dropdown">
          <button type="button" aria-label={t("language.select")} aria-haspopup="listbox" aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-card-foreground">
            <Globe size={16} aria-hidden="true" />
            <span>{compact ? current.code.toUpperCase() : current.nativeName}</span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {open && (
            <div className="absolute end-0 z-50 mt-2 w-[min(19rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-2 shadow-xl">
              <label className="relative block">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <span className="sr-only">{t("language.search")}</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("language.search")}
                  className="h-11 w-full rounded-lg border border-input bg-card ps-9 pe-3 text-sm" />
              </label>
              <div role="listbox" className="mt-2 max-h-72 overflow-y-auto">
                {filtered.map((language) => (
                  <button type="button" role="option" aria-selected={language.code === current.code}
                    aria-disabled={!language.available}
                    key={language.code} onClick={() => selectLanguage(language)}
                    disabled={!language.available}
                    className="flex w-full items-center gap-3 rounded-lg bg-card px-3 py-2.5 text-start enabled:hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{language.nativeName}</span>
                      <span className="block text-xs text-muted-foreground">{language.englishName}</span>
                    </span>
                    {!language.available && <span className="text-end text-xs text-muted-foreground">{t("language.comingSoon")}</span>}
                    {language.code === current.code && <Check size={17} className="text-primary" />}
                  </button>
                ))}
                {filtered.length === 0 && <p className="px-3 py-5 text-sm text-muted-foreground">{t("status.error")}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
