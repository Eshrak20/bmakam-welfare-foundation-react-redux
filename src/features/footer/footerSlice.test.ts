import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { configureStore } from "@reduxjs/toolkit";
import reducer, { fetchFooter } from "./footerSlice";

describe("footer data", () => {
  it("accepts null content and empty footer lists", async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({
      success: true,
      message: "Footer data retrieved successfully.",
      data: { content: null, addresses: [], social_media: [] },
    }), { status: 200 })) as typeof fetch;

    const store = configureStore({ reducer: { footer: reducer } });
    await store.dispatch(fetchFooter());

    assert.deepEqual(store.getState().footer.data, { content: null, addresses: [], social_media: [] });
    assert.equal(store.getState().footer.status, "succeeded");
  });

  it("accepts the current API address contract", async () => {
    const address = {
      id: 1,
      label: "Head Office",
      address_en: "Office address",
      address_bn: "অফিসের ঠিকানা",
      address_ar: "عنوان المكتب",
      phone: null,
      email: null,
    };
    globalThis.fetch = (async () => new Response(JSON.stringify({
      success: true,
      message: "Footer data retrieved successfully.",
      data: { content: null, addresses: [address], social_media: [] },
    }), { status: 200 })) as typeof fetch;

    const store = configureStore({ reducer: { footer: reducer } });
    await store.dispatch(fetchFooter());

    assert.deepEqual(store.getState().footer.data?.addresses, [address]);
  });

  it("does not issue another request after footer loading has started", async () => {
    let requestCount = 0;
    let resolve: (response: Response) => void = () => undefined;
    globalThis.fetch = (() => {
      requestCount += 1;
      return new Promise<Response>((done) => { resolve = done; });
    }) as typeof fetch;

    const store = configureStore({ reducer: { footer: reducer } });
    const firstRequest = store.dispatch(fetchFooter());
    const skippedRequest = await store.dispatch(fetchFooter());
    assert.equal(requestCount, 1);
    if (fetchFooter.rejected.match(skippedRequest)) {
      assert.equal(skippedRequest.meta.condition, true);
    } else {
      assert.fail("Expected the duplicate footer request to be skipped.");
    }

    resolve(new Response(JSON.stringify({
      success: true,
      message: "Footer data retrieved successfully.",
      data: { content: null, addresses: [], social_media: [] },
    }), { status: 200 }));
    await firstRequest;
  });
});
