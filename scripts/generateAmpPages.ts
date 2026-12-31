import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import {
    createSeoMetadata,
    seoLanguages,
    seoPageSlugs,
} from "../src/seo";
import type { SiteData } from "../src/types";
import { ampStyles } from "./ampStyles";

type Language = (typeof seoLanguages)[number];
type TranslationObject = Record<string, unknown>;
type ContentCard = { titleKey: string; descriptionKey: string; status?: string };

const root = process.cwd();
const outputDirectory = resolve(root, "dist");
const homeByLanguage = {} as Record<Language, TranslationObject>;
const legalByLanguage = {} as Record<Language, TranslationObject>;

for (const language of seoLanguages) {
  homeByLanguage[language] = await readJson(
    resolve(root, `src/i18n/locales/${language}/home.json`),
  );
  legalByLanguage[language] = await readJson(
    resolve(root, `src/i18n/locales/${language}/legal.json`),
  );
}

const [site, donations] = await Promise.all([
  readJson<SiteData>(resolve(root, "public/data/site.json")),
  readJson<ContentCard[]>(resolve(root, "public/data/donations.json")),
]);

const commonByLanguage: Record<Language, TranslationObject> = {
  en: await readJson(resolve(root, "src/i18n/locales/en/common.json")),
  bn: await readJson(resolve(root, "src/i18n/locales/bn/common.json")),
};
const translationCatalogs = {
  common: commonByLanguage,
  home: homeByLanguage,
  legal: legalByLanguage,
};

function renderAmpDocument({
  language,
  route,
  metadata,
  heading,
  content,
}: {
  language: Language;
  route: string;
  metadata: ReturnType<typeof createSeoMetadata>;
  heading: string;
  content: string;
}): string {
  const homeUrl = `/${language}/`;
  const logoName = language === "bn" ? site.nameBn : site.name;
  const structuredData = JSON.stringify(metadata.structuredData).replace(/</g, "\\u003c");

  return `<!doctype html>
<html amp lang="${language}">
  <head>
    <meta charset="utf-8">
    <title>${escapeHtml(metadata.title)}</title>
    <link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}">
    <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
    <meta name="description" content="${escapeHtml(metadata.description)}">
    <meta name="keywords" content="${escapeHtml(metadata.keywords.join(", "))}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <meta name="theme-color" content="#155C43">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${escapeHtml(site.name)}">
    <meta property="og:title" content="${escapeHtml(metadata.title)}">
    <meta property="og:description" content="${escapeHtml(metadata.description)}">
    <meta property="og:url" content="${escapeHtml(metadata.canonicalUrl)}">
    <meta property="og:locale" content="${metadata.locale}">
    <meta property="og:image" content="${escapeHtml(metadata.imageUrl)}">
    <link rel="alternate" hreflang="en" href="${escapeHtml(metadata.alternateUrls[0].url)}">
    <link rel="alternate" hreflang="bn" href="${escapeHtml(metadata.alternateUrls[1].url)}">
    <script async src="https://cdn.ampproject.org/v0.js"></script>
    <style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style>
    <noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>
    <style amp-custom>${ampStyles}</style>
    <script type="application/ld+json">${structuredData}</script>
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="${homeUrl}"><amp-img src="/favicon.svg" width="48" height="48" layout="fixed" alt="${escapeHtml(logoName)}"></amp-img><span>${escapeHtml(logoName)}</span></a>
      <nav aria-label="${escapeHtml(translate(language, "common.nav.home"))}">
        <a href="${homeUrl}">${escapeHtml(translate(language, "common.nav.home"))}</a>
        <a href="/${language}/contact">${escapeHtml(translate(language, "common.nav.contact"))}</a>
      </nav>
    </header>
    <main>
      <article>
        <h1>${escapeHtml(heading)}</h1>
        ${content}
        <p class="full-site"><a href="/${language}${route ? `/${route}` : "/"}">${escapeHtml(translate(language, "common.actions.learn"))}</a></p>
      </article>
    </main>
    <footer>
      <p>${escapeHtml(logoName)}</p>
      <p><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a> · <a href="tel:${escapeHtml(site.phone)}">${escapeHtml(site.phone)}</a></p>
      <p>${escapeHtml(site.address)}</p>
    </footer>
  </body>
</html>`;
}

function renderPageContent(language: Language, route: string): string {
  const translateText = (key: string) => escapeHtml(translate(language, `home.${key}`));

  switch (route) {
    case "":
      return `<p class="lead">${translateText("hero.mission")}</p>
        <section><h2>${translateText("sections.about")}</h2><p>${translateText("aboutText")}</p></section>
        ${renderCards(language, donations)}
        <p><a href="/${language}/get-involved">${translateText("ctaTitle")}</a></p>`;
    case "about":
      return `<p class="lead">${translateText("aboutText")}</p>
        <section><h2>${translateText("pages.about.vision")}</h2><p>${translateText("pages.about.visionText")}</p></section>
        <section><h2>${translateText("pages.about.mission")}</h2><p>${translateText("pages.about.missionText")}</p></section>`;
    case "get-involved":
      return `<p class="lead">${translateText("ctaText")}</p>
        <section><h2>${translateText("pages.involved.volunteer")}</h2><p>${translateText("pages.involved.inquiry")}</p></section>
        <section><h2>${translateText("pages.involved.partner")}</h2><p>${translateText("pages.involved.inquiry")}</p></section>
        <p class="notice">${language === "bn"
          ? "এই AMP সংস্করণে ফর্ম জমা দেওয়া যায় না। মূল ওয়েবসাইটে যোগাযোগ ফর্ম ব্যবহার করুন।"
          : "Forms cannot be submitted from this AMP version. Use the contact form on the full website."}</p>
        <p><a href="/${language}/contact">${translateText("pages.contact.title")}</a></p>`;
    case "impact":
      return `<p class="lead">${translateText("impactText")}</p>
        <section><h2>${translateText("impactHeading")}</h2><p>${translateText("pages.impact.description")}</p></section>`;
    case "contact":
      return `<p class="lead">${translateText("pages.contact.notice")}</p>
        <address><p>${escapeHtml(site.address)}</p><p><a href="tel:${escapeHtml(site.phone)}">${escapeHtml(site.phone)}</a></p>
        <p><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p></address>
        <p class="notice">${language === "bn"
          ? "ফর্ম জমা দিতে মূল ওয়েবসাইটের যোগাযোগ পৃষ্ঠা ব্যবহার করুন।"
          : "Use the contact page on the full website to submit an inquiry."}</p>`;
    case "donation":
      return `<p class="lead">${translateText("sections.donations")}</p>
        ${renderCards(language, donations)}
        <section><h2>${language === "bn" ? "ব্যাংক অনুদান" : "Bank donation information"}</h2>
        <amp-img src="/images/bank-qr.png" width="330" height="330" layout="responsive" alt="${language === "bn" ? "ব্যাংক অনুদানের তথ্য" : "Bank donation information"}"></amp-img></section>
        <section><h2>${language === "bn" ? "বিকাশ অনুদান" : "bKash donation information"}</h2>
        <amp-img src="/images/bkash-qr.png" width="585" height="585" layout="responsive" alt="${language === "bn" ? "বিকাশ অনুদানের তথ্য" : "bKash donation information"}"></amp-img></section>
        <p class="notice">${language === "bn"
          ? "এই ওয়েবসাইটের সংস্করণ বাস্তব পেমেন্ট গ্রহণ বা অনুদান নিশ্চিত করে না।"
          : "This website version does not collect real payments or confirm donations."}</p>`;
    case "treatment-cases":
      return `<p class="lead">${language === "bn"
        ? "শুধুমাত্র অনুমোদিত ও চিকিৎসা বিবরণীের বেনামী তথ্য এখানে দেখানো হয়। রোগীর পরিচয় ও ব্যক্তিগত চিকিৎসা তথ্য গোপন রাখা হয়।"
        : "Only approved, published treatment-case information is shown here. Patient identity and private medical information remain confidential."}</p>
        <p><a href="/${language}/treatment-cases">${language === "bn" ? "চিকিৎসা কেস দেখুন" : "Browse treatment cases"}</a></p>`;
    case "privacy":
      return renderLegalContent(language, "privacy");
    case "terms":
      return renderLegalContent(language, "terms");
    default:
      throw new Error(`AMP content is not defined for route: ${route}`);
  }
}

function renderLegalContent(language: Language, kind: "privacy" | "terms"): string {
  const key = `legal.${kind}`;
  const sections = lookupTranslation(language, `${key}.sections`);
  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error(
      `Invalid ${language} translation "${key}.sections" in ${translationFile(language, key)}: expected a non-empty list`,
    );
  }

  return `<p class="lead">${escapeHtml(translate(language, `${key}.subtitle`))}</p>
    <p>${escapeHtml(translate(language, `${key}.intro`))}</p>
    ${sections.map((_, index) => {
      const sectionKey = `${key}.sections.${index}`;
      const title = escapeHtml(translate(language, `${sectionKey}.title`));
      const paragraphs = lookupTranslation(language, `${sectionKey}.paragraphs`);
      if (!Array.isArray(paragraphs) || paragraphs.length === 0) {
        throw new Error(
          `Invalid ${language} translation "${sectionKey}.paragraphs" in ${translationFile(language, key)}: expected a non-empty list`,
        );
      }
      return `<section><h2>${title}</h2>${paragraphs.map((_, paragraphIndex) =>
        `<p>${escapeHtml(translate(language, `${sectionKey}.paragraphs.${paragraphIndex}`))}</p>`,
      ).join("")}</section>`;
    }).join("")}`;
}

function renderCards(language: Language, items: ContentCard[]): string {
  const label = language === "bn" ? "প্রস্তাবিত উদ্যোগ" : "Proposed initiative";

  return `<ul class="cards">${items.map((item) => `<li>
      <h3>${escapeHtml(translate(language, `home.${item.titleKey}`))}</h3>
      ${item.status === "proposed" ? `<span class="status">${label}</span>` : ""}
      <p>${escapeHtml(translate(language, `home.${item.descriptionKey}`))}</p>
    </li>`).join("")}</ul>`;
}

function getPageHeading(language: Language, route: string): string {
  const headings: Record<string, string> = {
    "": "home.hero.title",
    about: "home.pages.about.title",
    "get-involved": "home.pages.involved.title",
    impact: "home.pages.impact.heading",
    contact: "home.pages.contact.title",
    donation: "common.nav.donate",
    "treatment-cases": "common.nav.treatmentCases",
    privacy: "home.pages.privacy",
    terms: "home.pages.terms",
  };
  const key = headings[route];
  if (!key) throw new Error(`AMP heading is not defined for route: ${route}`);
  return translate(language, key);
}

function translate(language: Language, key: string): string {
  const value = lookupTranslation(language, key);
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `Invalid ${language} translation "${key}" in ${translationFile(language, key)}: expected non-empty text`,
    );
  }
  return value;
}

function lookupTranslation(language: Language, key: string): unknown {
  const namespace = key.startsWith("common.")
    ? "common"
    : key.startsWith("legal.")
      ? "legal"
      : "home";
  let value: unknown = translationCatalogs[namespace][language];
  const path = key.slice(namespace.length + 1);

  for (const segment of path.split(".")) {
    if (typeof value !== "object" || value === null || !Object.hasOwn(value, segment)) {
      throw new Error(
        `Missing ${language} translation "${key}" in ${translationFile(language, key)}`,
      );
    }
    value = (value as Record<string, unknown>)[segment];
  }

  return value;
}

function translationFile(language: Language, key: string): string {
  const namespace = key.startsWith("common.")
    ? "common"
    : key.startsWith("legal.")
      ? "legal"
      : "home";
  return resolve(root, `src/i18n/locales/${language}/${namespace}.json`);
}

async function readJson<T>(path: string): Promise<T> {
  return JSON.parse(await readFile(path, "utf8")) as T;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const generatedPages = seoLanguages.flatMap((language) =>
  seoPageSlugs.map((slug) => {
    const route = slug === "home" ? "" : slug;
    const metadata = createSeoMetadata(language, route);
    const pagePath = resolve(outputDirectory, "amp", language, route, "index.html");
    const html = renderAmpDocument({
      language,
      route,
      metadata,
      heading: getPageHeading(language, route),
      content: renderPageContent(language, route),
    });

    return { pagePath, html };
  }),
);

for (const { pagePath, html } of generatedPages) {
  await mkdir(dirname(pagePath), { recursive: true });
  await writeFile(pagePath, html);
}
