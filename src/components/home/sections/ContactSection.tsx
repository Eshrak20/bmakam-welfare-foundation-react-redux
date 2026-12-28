
import { Mail, MapPin, Phone } from "lucide-react";

import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { useAppSelector } from "../../../app/hooks";
import ContactForm from "../../forms/ContactForm";

export default function ContactSection() {
  const { t } = useTranslation(["home", "common"]);

  const { lang = "en" } = useParams<{ lang: string }>();

  const site = useAppSelector((state) => state.site.data);

  const isBangla = lang === "bn";

  return (
    <section
      id="contact"
      className="mx-auto w-[calc(100%-32px)] scroll-mt-24 py-1 sm:w-[calc(100%-48px)] sm:py-[72px] lg:max-w-[1160px]"
      aria-labelledby="home-contact-heading"
    >
      <div className="mb-7">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[.14em] text-warning">B-MAKAM CONTACT</p>

        <h2 className="my-2 text-4xl font-medium leading-tight text-primary sm:text-5xl [font-family:Georgia,'Noto_Sans_Bengali',serif]" id="home-contact-heading">
          {t("home:pages.contact.title")}
        </h2>

        <p className="max-w-[620px] leading-7 text-muted-foreground">{t("home:pages.contact.notice")}</p>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-lg lg:grid-cols-[1.5fr_.7fr]">
        <div className="p-6 sm:p-10">
          <ContactForm />
        </div>

        <aside className="bg-gradient-to-br from-primary-dark to-primary p-7 text-primary-foreground sm:p-10">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.14em] text-accent">B-MAKAM</p>

          <h3 className="text-2xl font-medium text-inherit [font-family:Georgia,'Noto_Sans_Bengali',serif]">{t("home:pages.contact.title")}</h3>

          <p className="mt-3 leading-7 text-primary-foreground/80">
            {t("home:hero.commitment")}
          </p>

          {site && (
            <div className="mt-8 grid [&_a]:flex [&_a]:items-start [&_a]:gap-3 [&_a]:border-t [&_a]:border-white/20 [&_a]:py-4 [&_a]:leading-6 [&_a]:text-white [&_p]:flex [&_p]:items-start [&_p]:gap-3 [&_p]:border-t [&_p]:border-white/20 [&_p]:py-4 [&_p]:leading-6 [&_p]:text-white [&_svg]:mt-1 [&_svg]:shrink-0 [&_svg]:text-accent [&_span]:grid [&_span]:min-w-0 [&_span]:gap-1 [&_span]:break-words [&_small]:text-[11px] [&_small]:font-extrabold [&_small]:uppercase [&_small]:tracking-widest [&_small]:text-primary-foreground/70">
              <a href={`tel:${site.phone}`}>
                <Phone size={18} aria-hidden="true" />

                <span>
                  <small>{t("common:forms.phone")}</small>
                  {site.phone}
                </span>
              </a>

              <a href={`mailto:${site.email}`}>
                <Mail size={18} aria-hidden="true" />

                <span>
                  <small>{t("common:forms.email")}</small>
                  {site.email}
                </span>
              </a>

              <p>
                <MapPin size={18} aria-hidden="true" />

                <span>
                  <small>
                    {isBangla ? "ঠিকানা" : "Location"}
                  </small>

                  {site.address}
                </span>
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
