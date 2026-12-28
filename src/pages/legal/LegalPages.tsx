import { useTranslation } from "react-i18next";

type LegalKind = "privacy" | "terms";
type LegalSection = { title: string; paragraphs: string[] };

function LegalPage({ kind }: { kind: LegalKind }) {
  const { t } = useTranslation("legal");
  const sections = t(`${kind}.sections`, { returnObjects: true }) as LegalSection[];

  return (
    <div className="min-h-full bg-background text-foreground">
      <header className="relative isolate overflow-hidden bg-secondary py-[48px] before:absolute before:-bottom-[88px] before:-left-[8%] before:-right-[8%] before:-z-10 before:h-[150px] before:rotate-[-2deg] before:rounded-[50%] before:bg-muted before:content-[''] after:absolute after:-left-[8%] after:-right-[8%] after:-top-[108px] after:-z-10 after:h-[150px] after:rotate-[3deg] after:rounded-[50%] after:bg-card after:content-[''] sm:py-[62px]">
        <div className="mx-auto w-[min(100%-2rem,920px)]">
          <p className="mb-3 text-[.76rem] font-extrabold uppercase tracking-[.14em] text-warning">B-MAKAM WELFARE FOUNDATION</p>
          <h1 className="text-[clamp(2.3rem,5vw,4rem)] leading-[1.12] text-primary">{t(`${kind}.title`)}</h1>
          <p className="mt-3.5 text-base text-muted-foreground">{t(`${kind}.subtitle`)}</p>
        </div>
      </header>
      <main className="mx-auto w-[min(100%-2rem,920px)] py-[34px] pb-14 sm:py-12 sm:pb-20">
        <p className="mb-9 text-[1.05rem] leading-[1.75] text-primary sm:leading-[1.9]">{t(`${kind}.intro`)}</p>
        {sections.map((section) => (
          <section className="border-t border-border py-7" key={section.title}>
            <h2 className="mb-3.5 text-[clamp(1.35rem,2.4vw,1.8rem)] text-primary [font-family:Georgia,'Noto_Sans_Bengali',serif]">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p className="mb-3 leading-[1.75] text-muted-foreground sm:leading-[1.9] last:mb-0" key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </main>
    </div>
  );
}

export function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}

export function TermsPage() {
  return <LegalPage kind="terms" />;
}
