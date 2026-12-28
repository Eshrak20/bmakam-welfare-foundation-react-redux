import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  localizedMediaText,
  mediaFileUrl,
  safeYouTubeEmbedUrl,
} from "./mediaUtils";

describe("media localization and video safety", () => {
  it("uses the selected language then English, Bangla, and Arabic for missing titles", () => {
    const record = { title_en: "English title", title_bn: "বাংলা শিরোনাম", title_ar: "عنوان عربي" };
    assert.equal(localizedMediaText(record, "title", "bn", "Untitled"), "বাংলা শিরোনাম");
    assert.equal(localizedMediaText({ title_bn: "বাংলা শিরোনাম" }, "title", "ar", "Untitled"), "বাংলা শিরোনাম");
    assert.equal(localizedMediaText({}, "title", "en", "Untitled"), "Untitled");
  });

  it("embeds only YouTube records with a standard 11-character video ID", () => {
    assert.equal(
      safeYouTubeEmbedUrl("youtube", "dQw4w9WgXcQ"),
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    );
    assert.equal(safeYouTubeEmbedUrl("youtube", "not-a-valid-id"), null);
    assert.equal(safeYouTubeEmbedUrl("uploaded", "dQw4w9WgXcQ"), null);
  });

  it("builds storage URLs and leaves already-absolute image URLs untouched", () => {
    assert.equal(
      mediaFileUrl("media/albums/photo.jpg", "https://media.example.test/"),
      "https://media.example.test/storage/media/albums/photo.jpg",
    );
    assert.equal(
      mediaFileUrl("https://cdn.example.test/photo.jpg", "https://media.example.test"),
      "https://cdn.example.test/photo.jpg",
    );
  });
});
