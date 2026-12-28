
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
      className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[18px]"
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
            className="min-w-0 rounded-[18px] border border-border bg-gradient-to-br from-card to-background p-[clamp(24px,3vw,36px)] shadow-sm [&_h2]:mt-2.5 [&_h2]:text-[clamp(1.45rem,2.4vw,2rem)] [&_h2]:leading-[1.2] [&_h2]:text-primary [&_h2]:[font-family:Georgia,'Noto_Sans_Bengali',serif] [&_h3]:mt-6 [&_h3]:text-base [&_h3]:text-primary [&_>p]:mt-3.5 [&_>p]:leading-[1.75] [&_>p]:text-muted-foreground [&_blockquote]:mt-[18px] [&_blockquote]:border-l-[3px] [&_blockquote]:border-accent [&_blockquote]:bg-accent/10 [&_blockquote]:py-3.5 [&_blockquote]:pl-[18px] [&_blockquote]:pr-4 [&_blockquote]:font-bold [&_blockquote]:leading-[1.65] [&_blockquote]:text-accent-foreground"
            key={section.titleKey}
          >
            {section.subtitleKey && (
              <span className="block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">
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

                <ul className="mt-[18px] grid list-none gap-[11px] [&_li]:relative [&_li]:pl-[22px] [&_li]:leading-[1.65] [&_li]:text-muted-foreground [&_li::before]:absolute [&_li::before]:left-0.5 [&_li::before]:top-[.62em] [&_li::before]:size-2 [&_li::before]:rounded-full [&_li::before]:bg-warning [&_li::before]:content-['']">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {section.noteKey && (
              <p className="mt-[22px] rounded-[10px] bg-muted p-[15px_17px] text-[.9rem] text-muted-foreground">
                {t(section.noteKey)}
              </p>
            )}
          </article>
        );
      })}
    </section>
  );
}
