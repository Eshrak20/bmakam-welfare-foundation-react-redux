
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
      className="home-container home-contact"
      aria-labelledby="home-contact-heading"
    >
      <div className="home-contact__header">
        <p className="home-kicker">B-MAKAM CONTACT</p>

        <h2 id="home-contact-heading">
          {t("home:pages.contact.title")}
        </h2>

        <p>{t("home:pages.contact.notice")}</p>
      </div>

      <div className="home-contact__body">
        <div className="home-contact__form">
          <ContactForm />
        </div>

        <aside className="home-contact__info">
          <p className="home-kicker">B-MAKAM</p>

          <h3>{t("home:pages.contact.title")}</h3>

          <p className="home-contact__info-copy">
            {t("home:hero.commitment")}
          </p>

          {site && (
            <div className="home-contact__details">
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
