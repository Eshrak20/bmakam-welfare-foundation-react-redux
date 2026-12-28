import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { configureStore } from "@reduxjs/toolkit";
import mediaReducer, { fetchMediaAlbumsThunk } from "./mediaSlice";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mediaResponse(data: Array<{ id: number; slug: string }>, total = data.length): Response {
  return new Response(JSON.stringify({
    success: true,
    message: "Media albums retrieved successfully.",
    code: 200,
    data,
    meta: {
      current_page: 1,
      last_page: 1,
      per_page: 10,
      total,
      from: data.length ? 1 : null,
      to: data.length || null,
      has_more_pages: false,
    },
    links: { first: "?page=1", last: "?page=1", prev: null, next: null },
  }), { status: 200 });
}

function createMediaStore() {
  return configureStore({ reducer: { media: mediaReducer } });
}

describe("media album request state", () => {
  it("transitions through loading to an explicit empty success with API pagination", async () => {
    let resolveFetch: (response: Response) => void = () => undefined;
    let acceptHeader: string | null = null;
    globalThis.fetch = ((_, init) => {
      acceptHeader = new Headers(init?.headers).get("Accept");
      return new Promise<Response>((resolve) => { resolveFetch = resolve; });
    }) as typeof fetch;
    const store = createMediaStore();
    const request = store.dispatch(fetchMediaAlbumsThunk({ page: 1 }));

    assert.equal(store.getState().media.albums.status, "loading");
    resolveFetch(mediaResponse([], 0));
    await request;

    assert.equal(store.getState().media.albums.status, "succeeded");
    assert.deepEqual(store.getState().media.albums.data, []);
    assert.equal(store.getState().media.albums.meta?.total, 0);
    assert.equal(store.getState().media.albums.meta?.per_page, 10);
    assert.equal(acceptHeader, "application/json");
  });

  it("surfaces API validation errors for invalid event-date filters", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({
      success: false,
      message: "The given data was invalid.",
      errors: { date_from: ["The start date must be before the end date."] },
    }), { status: 422 })) as typeof fetch;
    const store = createMediaStore();

    await store.dispatch(fetchMediaAlbumsThunk({
      page: 1,
      date_from: "2026-12-31",
      date_to: "2026-01-01",
    }));

    assert.equal(store.getState().media.albums.status, "failed");
    assert.match(store.getState().media.albums.error ?? "", /start date must be before the end date/i);
  });

  it("reports network failures instead of treating them as empty results", async () => {
    globalThis.fetch = (async () => { throw new Error("offline"); }) as typeof fetch;
    const store = createMediaStore();

    await store.dispatch(fetchMediaAlbumsThunk({ page: 1 }));

    assert.equal(store.getState().media.albums.status, "failed");
    assert.match(store.getState().media.albums.error ?? "", /unable to reach the server/i);
  });

  it("reports server failures with the API message", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({
      success: false,
      message: "Media service is temporarily unavailable.",
    }), { status: 503 })) as typeof fetch;
    const store = createMediaStore();

    await store.dispatch(fetchMediaAlbumsThunk({ page: 1 }));

    assert.equal(store.getState().media.albums.status, "failed");
    assert.match(store.getState().media.albums.error ?? "", /temporarily unavailable/i);
  });

  it("does not allow a slower older filter request to replace newer results", async () => {
    const pending: Array<(response: Response) => void> = [];
    globalThis.fetch = (() => new Promise<Response>((resolve) => { pending.push(resolve); })) as typeof fetch;
    const store = createMediaStore();
    const olderRequest = store.dispatch(fetchMediaAlbumsThunk({ page: 1, search: "old query" }));
    const newerRequest = store.dispatch(fetchMediaAlbumsThunk({ page: 1, search: "new query" }));

    assert.equal(pending.length, 2);
    pending[1](mediaResponse([{ id: 2, slug: "new-result" }]));
    await newerRequest;
    pending[0](mediaResponse([{ id: 1, slug: "old-result" }]));
    await olderRequest;

    assert.deepEqual(store.getState().media.albums.data.map((album) => album.slug), ["new-result"]);
  });
});
