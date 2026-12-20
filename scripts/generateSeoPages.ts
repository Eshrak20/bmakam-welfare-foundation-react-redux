import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createSeoMetadata, renderSeoTags, seoLanguages, seoPageSlugs } from "../src/seo";

const outputDirectory = resolve(process.cwd(), "dist");
const templatePath = resolve(outputDirectory, "index.html");
const template = await readFile(templatePath, "utf8");
const seoMarker = /<!-- SEO_METADATA_START -->[\s\S]*?<!-- SEO_METADATA_END -->/;

if (!seoMarker.test(template)) {
  throw new Error("Could not find SEO metadata markers in dist/index.html");
}

const homepageHtml = template.replace(
  seoMarker,
  renderSeoTags(createSeoMetadata("en", "")),
);
await writeFile(templatePath, homepageHtml);

for (const language of seoLanguages) {
  for (const slug of seoPageSlugs) {
    const route = slug === "home" ? "" : slug;
    const pagePath = resolve(outputDirectory, language, route, "index.html");
    const html = homepageHtml.replace(
      seoMarker,
      renderSeoTags(createSeoMetadata(language, route)),
    );

    await mkdir(dirname(pagePath), { recursive: true });
    await writeFile(pagePath, html);
  }
}
