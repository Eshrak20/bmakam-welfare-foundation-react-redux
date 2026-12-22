import { useTranslation } from "react-i18next";
import "./legal.css";

type LegalKind = "privacy" | "terms";
type LegalSection = { title: string; paragraphs: string[] };

function LegalPage({ kind }: { kind: LegalKind }) {
  const { t } = useTranslation("legal");
  const sections = t(`${kind}.sections`, { returnObjects: true }) as LegalSection[];

  return (
    <div className="legal-page">
      <header className="legal-hero">
        <div className="legal-container">
          <p className="legal-hero__eyebrow">B-MAKAM WELFARE FOUNDATION</p>
          <h1>{t(`${kind}.title`)}</h1>
          <p>{t(`${kind}.subtitle`)}</p>
        </div>
      </header>
      <main className="legal-content">
        <p className="legal-content__intro">{t(`${kind}.intro`)}</p>
        {sections.map((section) => (
          <section className="legal-content__section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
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
