import { describe, it } from "node:test";
import assert from "node:assert/strict";
import reducer, { fetchAboutUsThunk } from "./aboutSpeechesSlice";

describe("About Us state", () => {
  it("marks a 404 response as not found instead of a load error", () => {
    const pending = fetchAboutUsThunk.pending("about-request", "en");
    const loading = reducer(undefined, pending);
    const rejected = fetchAboutUsThunk.rejected(
      null,
      "about-request",
      "en",
      { message: "About Us not found", notFound: true },
    );
    const state = reducer(loading, rejected);

    assert.equal(state.about.status, "failed");
    assert.equal(state.about.notFound, true);
    assert.equal(state.about.error, null);
  });
});
