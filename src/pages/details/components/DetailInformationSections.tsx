
import { useTranslation } from "react-i18next";

import { detailInformation } from "../data/detailInformation";

interface DetailInformationSectionsProps {
  id: string;
}

export default function DetailInformationSections({
  id,
}: DetailInformationSectionsProps) {
  const { t } = useTranslation("home");
  const sections = detailInformation[id];

  if (!sections) return null;

  return (
    <section
      className="detail-information"
      aria-label="Additional program and initiative information"
    >
      {sections.map((section) => {
        const rawItems = section.itemsKey
          ? t(section.itemsKey, { returnObjects: true })
          : [];

        const items = Array.isArray(rawItems)
          ? rawItems.filter(
              (item): item is string => typeof item === "string",
            )
          : [];

        return (
          <article
            className="detail-information__card"
            key={section.titleKey}
          >
            {section.subtitleKey && (
              <span className="detail-label">
                {t(section.subtitleKey)}
              </span>
            )}

            <h2>{t(section.titleKey)}</h2>

            {section.descriptionKey && (
              <p>{t(section.descriptionKey)}</p>
            )}

            {section.principleKey && (
              <blockquote>{t(section.principleKey)}</blockquote>
            )}

            {items.length > 0 && (
              <>
                <h3>{section.itemsHeading}</h3>

                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {section.noteKey && (
              <p className="detail-information__note">
                {t(section.noteKey)}
              </p>
            )}
          </article>
        );
      })}
    </section>
  );
}
