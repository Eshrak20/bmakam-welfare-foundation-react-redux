import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  localizedSectionDescription,
  localizedSectionText,
  localizedSectionTitle,
} from "./sectionLocalization";
import type { ContentSection } from "./sectionsTypes";

const section: ContentSection = {
  id: 2,
  slug: "community-work",
  title: "Community Work",
  description: "Community support",
  image: null,
  translations: {
    title: { en: "Community Work", bn: "কমিউনিটি কার্যক্রম" },
    description: { en: "Community support", bn: "সম্প্রদায়ের সহায়তা" },
  },
};

describe("section localization", () => {
  it("uses the requested backend translation and falls back to the default value", () => {
    assert.equal(localizedSectionTitle(section, "bn"), "কমিউনিটি কার্যক্রম");
    assert.equal(localizedSectionDescription(section, "ar"), "Community support");
    assert.equal(
      localizedSectionText({ value: "Entry title", translations: { bn: "প্রবেশ শিরোনাম" } }, "bn"),
      "প্রবেশ শিরোনাম",
    );
  });
});
