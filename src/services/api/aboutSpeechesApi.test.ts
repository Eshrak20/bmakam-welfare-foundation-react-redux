import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildSpeechQuery,
  fetchAboutUs,
  parseAboutUsResponse,
  parseSpeechesResponse,
  parseSpeechResponse,
} from "./aboutSpeechesApi";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

const aboutUs = {
  id: 2,
  title: "<p>About the foundation</p>",
  description: "<p>Supporting communities.</p>",
  mission: { title: "Our mission", description: "<p>Improve lives.</p>" },
  vision: { title: "Our vision", description: "<p>A thriving society.</p>" },
  main_image: "https://example.test/about.jpg",
  is_published: true,
  published_at: "2025-01-15T12:00:00Z",
  translations: {
    title: { en: "<p>About the foundation</p>", bn: null },
    description: { en: "<p>Supporting communities.</p>" },
    mission_title: { en: "Our mission" },
    mission_description: { en: "<p>Improve lives.</p>" },
    vision_title: { en: "Our vision" },
    vision_description: { en: "<p>A thriving society.</p>" },
  },
};

const speech = {
  id: 3,
  speaker_type: "president",
  speaker_name: "Foundation President",
  designation: "President",
  title: "<p>A message to our community</p>",
  description: "<p>Our shared goals.</p>",
  speech_content: "<p>Thank you for your support.</p>",
  speaker_image: null,
  published_at: null,
  sort_order: 1,
} as const;

describe("About Us and speeches API contracts", () => {
  it("reads the About Us data envelope", () => {
    const result = parseAboutUsResponse({ success: true, message: "OK", data: aboutUs });
    assert.equal(result.mission.title, "Our mission");
    assert.equal(result.translations.title.bn, null);
    assert.equal(result.main_image, "https://example.test/about.jpg");
  });

  it("rejects incomplete About Us responses", () => {
    assert.throws(
      () => parseAboutUsResponse({ success: true, data: { id: 1 } }),
      /invalid response/i,
    );
  });

  it("uses the failure message for a missing About Us response", () => {
    assert.throws(
      () => parseAboutUsResponse({ success: false, message: "About Us not found", data: null }),
      /About Us not found/,
    );
  });

  it("requests localized About Us data with the JSON Accept header", async () => {
    let requestUrl = "";
    let requestMethod = "";
    let acceptHeader: string | null = null;
    globalThis.fetch = (async (input, init) => {
      requestUrl = String(input);
      requestMethod = init?.method ?? "GET";
      acceptHeader = new Headers(init?.headers).get("Accept");
      return new Response(JSON.stringify({ success: true, message: "OK", data: aboutUs }));
    }) as typeof fetch;

    await fetchAboutUs("ar");

    const url = new URL(requestUrl, "http://localhost");
    assert.equal(url.pathname.endsWith("/v1/about-us"), true);
    assert.equal(url.searchParams.get("lang"), "ar");
    assert.equal(requestMethod, "GET");
    assert.equal(acceptHeader, "application/json");
  });

  it("accepts paginated published speeches and detail envelopes", () => {
    const page = parseSpeechesResponse({
      success: true,
      data: [speech],
      meta: {
        current_page: 1,
        last_page: 1,
        per_page: 12,
        total: 1,
        from: 1,
        to: 1,
        has_more_pages: false,
      },
      links: { first: "/speeches?page=1", last: "/speeches?page=1", prev: null, next: null },
    });

    assert.equal(page.data[0]?.speaker_type, "president");
    assert.equal(
      parseSpeechResponse({ success: true, message: "OK", data: speech }).id,
      3,
    );
  });

  it("builds the documented speech filters with a fixed page size of twelve", () => {
    const query = new URLSearchParams(buildSpeechQuery({
      language: "bn",
      speakerType: "chairman",
      sort: "oldest",
      page: 2,
    }));

    assert.equal(query.get("lang"), "bn");
    assert.equal(query.get("speaker_type"), "chairman");
    assert.equal(query.get("sort"), "oldest");
    assert.equal(query.get("per_page"), "12");
    assert.equal(query.get("page"), "2");
  });
});
