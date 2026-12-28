import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../app/hooks";
import CardGrid from "../components/cards/CardGrid";
import InquiryForm from "../components/forms/InquiryForm";
import ContactForm from "../components/forms/ContactForm";

export function ProgramsPage() {
  const items = useAppSelector((state) => state.programs.data) || [];
  const donationItems = (useAppSelector((state) => state.donations.data) || []).slice(0, 3);
  const { t } = useTranslation("home");
  return <Page title={t("pages.programs")}>
    <CardGrid items={items} />
    <section className="mt-14" aria-labelledby="donation-opportunities-heading">
      <h2 id="donation-opportunities-heading" className="mb-5 text-2xl font-bold">{t("sections.donations")}</h2>
      <CardGrid items={donationItems} kind="donation" />
    </section>
  </Page>;
}
export function InitiativesPage() {
  const items = useAppSelector((state) => state.initiatives.data) || [];
  const { t } = useTranslation("home");
  return <Page title={t("pages.initiatives")}><CardGrid items={items} proposed /><Notice /></Page>;
}
export function AboutPage() {
  const { t } = useTranslation("home");
  return (
    <Page title={t("pages.about.title")}>
      <div className="grid gap-6 md:grid-cols-2">
        <ContentCard title={t("pages.about.vision")} text={t("pages.about.visionText")} />
        <ContentCard title={t("pages.about.mission")} text={t("pages.about.missionText")} />
      </div>
      <p className="mt-6 max-w-3xl text-muted-foreground leading-8">{t("aboutText")}</p>
    </Page>
  );
}
export function GetInvolvedPage() {
  const { lang = "en" } = useParams();
  const { t } = useTranslation("home");
  const funds = useAppSelector((state) => state.donations.data) || [];
  const options = [["volunteer","volunteer"],["partner","partnership"]];
  return (
    <Page title={t("pages.involved.title")}>
      <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <div className="grid content-start gap-4">
          {options.map(([title, form]) => (
            <div key={form} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-bold">{t(`pages.involved.${title}`)}</h3>
              <Link to={`/${lang}/contact`} className="mt-3 inline-block text-sm font-bold text-primary">{t("pages.involved.inquiry")} →</Link>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-card p-5 sm:p-8"><InquiryForm formType="partnership" categories={funds} /></div>
      </div>
    </Page>
  );
}
export function ImpactPage() {
  const { t } = useTranslation("home");
  return <Page title={t("pages.impact.heading")}><div className="rounded-xl border border-accent/30 bg-accent/10 p-8 text-center"><h2 className="text-2xl font-bold">{t("impactHeading")}</h2><p className="mt-4 text-muted-foreground">{t("pages.impact.description")}</p></div></Page>;
}
export function ContactPage() {
  const { t } = useTranslation(["home","common"]);
  return <Page title={t("home:pages.contact.title")}><div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><ContactInfo /><div className="rounded-xl border border-border bg-card p-5 sm:p-8"><ContactForm /></div></div></Page>;
}

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-primary py-[54px] text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-3 text-[clamp(2.55rem,6vw,4.4rem)] font-medium leading-[1.1] text-inherit [font-family:Georgia,'Noto_Sans_Bengali',serif]">{title}</h1>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">{children}</section>
    </>
  );
}

function ContentCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-xl border border-border bg-card p-7">
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <p className="mt-4 leading-8 text-muted-foreground">{text}</p>
    </article>
  );
}

function Notice() {
  return (
    <p className="mt-6 rounded-lg border border-accent/30 bg-accent/10 p-4 text-sm leading-7 text-muted-foreground">
      All initiatives are proposed and not presented as operational facilities. Healthcare work is subject to qualified professionals, evidence-based standards and relevant licensing and regulatory approvals.
    </p>
  );
}

function ContactInfo() {
  const site = useAppSelector((state) => state.site.data);
  if (!site) return null;
  return (
    <aside className="h-fit rounded-xl bg-primary p-6 text-primary-foreground">
      <h2 className="text-2xl font-bold">B-MAKAM Welfare Foundation</h2>
      <div className="mt-5 grid gap-4 text-sm">
        <a href={`tel:${site.phone}`} className="underline-offset-4 hover:underline">{site.phone}</a>
        <a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">{site.email}</a>
        <p className="leading-7">{site.address}</p>
      </div>
    </aside>
  );
}
import type { ReactNode } from "react";
