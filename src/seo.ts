import seoContent from "./i18n/locales/en/seo.json";

type SeoPageKey = keyof typeof seoContent.pages;
type SeoPage = (typeof seoContent.pages)[SeoPageKey];

export interface SeoMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ampUrl: string;
  locale: string;
  alternateUrls: { language: string; url: string }[];
  imageUrl: string;
  structuredData: Record<string, unknown>;
}

const origin = seoContent.site.url.replace(/\/+$/, "");
const supportedLanguages = ["en", "bn"] as const;
export const seoLanguages = supportedLanguages;
export const seoPageSlugs = Object.keys(seoContent.pages);

export function createSeoMetadata(language: string, slug: string): SeoMetadata {
  const pageSlug = slug.startsWith("treatment-cases/") ? "treatment-cases" : slug;
  const pageKey = Object.hasOwn(seoContent.pages, pageSlug) ? (pageSlug as SeoPageKey) : "home";
  const page: SeoPage = seoContent.pages[pageKey];
  const path = slug ? `/${slug}` : "/";
  const ampPath = path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${origin}/${language}${path}`;
  const imageUrl = new URL(seoContent.site.logo, `${origin}/`).href;
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    canonicalUrl,
    ampUrl: `${origin}/amp/${language}${ampPath}`,
    locale: language === "bn" ? "bn_BD" : "en_US",
    alternateUrls: [
      ...supportedLanguages.map((code) => ({
        language: code,
        url: `${origin}/${code}${path}`,
      })),
      { language: "x-default", url: `${origin}/en${path}` },
    ],
    imageUrl,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": organizationId,
          name: seoContent.site.name,
          url: origin,
          description: seoContent.site.description,
          logo: {
            "@type": "ImageObject",
            url: imageUrl,
          },
          email: seoContent.site.email,
          telephone: seoContent.site.telephone,
          address: {
            "@type": "PostalAddress",
            ...seoContent.site.address,
          },
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: seoContent.site.name,
          url: origin,
          publisher: { "@id": organizationId },
          inLanguage: supportedLanguages,
        },
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: page.title,
          description: page.description,
          isPartOf: { "@id": websiteId },
          about: { "@id": organizationId },
          inLanguage: language,
        },
      ],
    },
  };
}

export function renderSeoTags(metadata: SeoMetadata): string {
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    metaTag("name", "description", metadata.description),
    metaTag("name", "keywords", metadata.keywords.join(", ")),
    metaTag("name", "robots", "index,follow,max-image-preview:large"),
    metaTag("property", "og:type", "website"),
    metaTag("property", "og:site_name", seoContent.site.name),
    metaTag("property", "og:title", metadata.title),
    metaTag("property", "og:description", metadata.description),
    metaTag("property", "og:url", metadata.canonicalUrl),
    metaTag("property", "og:locale", metadata.locale),
    metaTag("property", "og:image", metadata.imageUrl),
    metaTag("property", "og:image:alt", seoContent.site.name),
    metaTag("name", "twitter:card", "summary"),
    metaTag("name", "twitter:title", metadata.title),
    metaTag("name", "twitter:description", metadata.description),
    metaTag("name", "twitter:image", metadata.imageUrl),
    `<link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />`,
    ...metadata.alternateUrls.map(
      ({ language, url }) =>
        `<link rel="alternate" hreflang="${escapeHtml(language)}" href="${escapeHtml(url)}" />`,
    ),
    `<link rel="amphtml" href="${escapeHtml(metadata.ampUrl)}" />`,
    `<script id="seo-structured-data" type="application/ld+json">${JSON.stringify(metadata.structuredData).replace(/</g, "\\u003c")}</script>`,
  ];

  return `<!-- SEO_METADATA_START -->\n${tags.join("\n")}\n<!-- SEO_METADATA_END -->`;
}

export function updateSeoMetadata(language: string, pathname: string): void {
  const slug = pathname.split("/").filter(Boolean).slice(1).join("/");
  const metadata = createSeoMetadata(language, slug);

  document.title = metadata.title;
  setMeta("name", "description", metadata.description);
  setMeta("name", "keywords", metadata.keywords.join(", "));
  setMeta("name", "robots", "index,follow,max-image-preview:large");
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", seoContent.site.name);
  setMeta("property", "og:title", metadata.title);
  setMeta("property", "og:description", metadata.description);
  setMeta("property", "og:url", metadata.canonicalUrl);
  setMeta("property", "og:locale", metadata.locale);
  setMeta("property", "og:image", metadata.imageUrl);
  setMeta("property", "og:image:alt", seoContent.site.name);
  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", metadata.title);
  setMeta("name", "twitter:description", metadata.description);
  setMeta("name", "twitter:image", metadata.imageUrl);

  setLink("canonical", undefined, metadata.canonicalUrl);
  for (const alternate of metadata.alternateUrls) {
    setLink("alternate", alternate.language, alternate.url);
  }
  setLink("amphtml", undefined, metadata.ampUrl);

  let structuredData = document.querySelector<HTMLScriptElement>("#seo-structured-data");
  if (!structuredData) {
    structuredData = document.createElement("script");
    structuredData.id = "seo-structured-data";
    structuredData.type = "application/ld+json";
    document.head.appendChild(structuredData);
  }
  structuredData.textContent = JSON.stringify(metadata.structuredData);
}

function setMeta(attribute: "name" | "property", key: string, content: string): void {
  let element = Array.from(document.head.querySelectorAll("meta")).find(
    (meta) => meta.getAttribute(attribute) === key,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setLink(rel: string, language: string | undefined, href: string): void {
  let element = Array.from(document.head.querySelectorAll("link")).find(
    (link) => link.rel === rel && link.hreflang === (language ?? ""),
  );
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    if (language) element.hreflang = language;
    document.head.appendChild(element);
  }
  element.href = href;
}

function metaTag(attribute: "name" | "property", key: string, content: string): string {
  return `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
