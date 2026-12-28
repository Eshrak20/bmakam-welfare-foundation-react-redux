import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildMediaQuery, isValidMediaDateRange, parseMediaPage } from "./mediaApi";
import type { MediaAlbum } from "../../features/media/mediaTypes";

const sampleAlbum: MediaAlbum = { id: 1, slug: "community-day", title_en: "Community Day" };

function paginatedResponse(data: MediaAlbum[] = [sampleAlbum]) {
  return {
    success: true,
    message: "Media albums retrieved successfully.",
    code: 200,
    data,
    meta: {
      current_page: 1,
      last_page: 1,
      per_page: 10,
      total: data.length,
      from: data.length ? 1 : null,
      to: data.length || null,
      has_more_pages: false,
    },
    links: { first: "/albums?page=1", last: "/albums?page=1", prev: null, next: null },
  };
}

describe("media API contracts", () => {
  it("preserves validated pagination metadata and empty result pages", () => {
    const result = parseMediaPage(paginatedResponse([]), (value): value is MediaAlbum => (
      typeof value === "object" && value !== null && "slug" in value
    ));

    assert.deepEqual(result.data, []);
    assert.equal(result.meta.per_page, 10);
    assert.equal(result.meta.total, 0);
    assert.equal(result.links.next, null);
  });

  it("rejects malformed paginated API responses", () => {
    assert.throws(
      () => parseMediaPage({ ...paginatedResponse(), meta: { current_page: 1 } }, (value): value is MediaAlbum => Boolean(value)),
      /invalid paginated response/i,
    );
  });

  it("surfaces API-declared media errors", () => {
    assert.throws(
      () => parseMediaPage(
        { success: false, message: "Media is temporarily unavailable." },
        (value): value is MediaAlbum => Boolean(value),
      ),
      /temporarily unavailable/i,
    );
  });

  it("requests server-side pages with exactly ten items and applies filters", () => {
    const params = new URLSearchParams(buildMediaQuery({
      page: 3,
      category: "tree-planting",
      year: "2025",
      search: "community work",
      date_from: "2025-03-01",
      date_to: "2025-08-31",
      sort: "title_desc",
      featured: false,
    }));

    assert.equal(params.get("per_page"), "10");
    assert.equal(params.get("page"), "3");
    assert.equal(params.get("category"), "tree-planting");
    assert.equal(params.get("year"), "2025");
    assert.equal(params.get("search"), "community work");
    assert.equal(params.get("date_from"), "2025-03-01");
    assert.equal(params.get("date_to"), "2025-08-31");
    assert.equal(params.get("sort"), "title_desc");
    assert.equal(params.get("featured"), "0");
    assert.equal(new URLSearchParams(buildMediaQuery({ page: 2, featured: true })).get("featured"), "1");
    assert.equal(new URLSearchParams(buildMediaQuery({ page: 1, sort: "sort_order" })).get("sort"), "sort_order");
  });

  it("allows partial inclusive date ranges and rejects invalid or reversed dates", () => {
    assert.equal(isValidMediaDateRange("2025-02-01", ""), true);
    assert.equal(isValidMediaDateRange("", "2025-02-28"), true);
    assert.equal(isValidMediaDateRange("2025-02-01", "2025-02-01"), true);
    assert.equal(isValidMediaDateRange("2025-02-29", "2025-03-01"), false);
    assert.equal(isValidMediaDateRange("2025-03-02", "2025-03-01"), false);
  });
});
