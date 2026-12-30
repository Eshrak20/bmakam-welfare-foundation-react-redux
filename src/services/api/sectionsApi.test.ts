import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  parseSection,
  parseSectionEntries,
  parseSectionEntry,
  parseSections,
} from "./sectionsApi";

const section = {
  id: 8,
  slug: "community-work",
  title: "Community Work",
  description: "Local support",
  image: null,
  sort_order: 2,
  show_on_home: true,
  entries_count: 1,
  translations: {
    title: { en: "Community Work", bn: "কমিউনিটি কার্যক্রম", ar: null },
    description: { en: "Local support", bn: null, ar: null },
  },
};

const entry = {
  id: 11,
  slug: "local-clinic",
  status: "published",
  is_featured: false,
  show_on_home: true,
  sort_order: 1,
  title: { value: "Local Clinic", translations: { bn: "স্থানীয় ক্লিনিক" } },
  short_description: { value: "Care close to home", translations: {} },
  description: { value: "<p>Community health support.</p>", translations: {} },
  cover_image: "https://api.example.org/storage/clinic.jpg",
  media_category: null,
  gallery: [
    { id: 2, image: "https://api.example.org/storage/gallery.jpg", caption: { value: "Clinic", translations: {} }, sort_order: 1 },
  ],
};

describe("sections API contracts", () => {
  it("parses dynamic sections without assuming section names or slugs", () => {
    assert.deepEqual(parseSections({ success: true, data: [section] }), [section]);
    assert.deepEqual(parseSection({ success: true, data: section }), section);
  });

  it("parses section entries and entry detail with galleries", () => {
    assert.deepEqual(parseSectionEntries({ data: [entry] }), [entry]);
    assert.deepEqual(parseSectionEntry({ success: true, data: entry }), entry);
  });

  it("surfaces API errors and rejects malformed section data", () => {
    assert.throws(
      () => parseSections({ success: false, message: "Sections unavailable." }),
      /Sections unavailable/,
    );
    assert.throws(() => parseSections({ data: [{ id: 1, title: "Missing slug" }] }), /invalid sections/i);
    assert.throws(() => parseSectionEntries({ data: [{ id: 1, slug: "missing-title" }] }), /invalid entries/i);
  });
});
