import { useTranslation } from "react-i18next";

export function PrivacyPage() {
  const { t } = useTranslation(["common","home"]);
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold">{t("home:pages.privacy")}</h1>
      <div className="mt-8 space-y-5 leading-8 text-muted-foreground">
        <p>We do not operate a backend or send submitted form data to B-MAKAM Welfare Foundation in this version.</p>
        <p>Contact, volunteer, partnership and donation inquiry data is stored only in localStorage in the visitor's browser. Users should not submit sensitive financial or payment information.</p>
        <p>Language preference is stored locally under the key "bmakam_language".</p>
        <p>Future API integration must use a documented retention policy and appropriate privacy safeguards.</p>
      </div>
    </section>
  );
}

export function TermsPage() {
  const { t } = useTranslation(["common","home"]);
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold">{t("home:pages.terms")}</h1>
      <div className="mt-8 space-y-5 leading-8 text-muted-foreground">
        <p>Information on this website is provided for general nonprofit awareness and inquiry purposes.</p>
        <p>Proposed initiatives are not operational facilities and do not represent completed projects or guaranteed services.</p>
        <p>Healthcare information must not be interpreted as medical advice. Qualified professionals and relevant authorities determine services and approvals.</p>
        <p>This version does not collect real payments or confirm donations.</p>
      </div>
    </section>
  );
}
