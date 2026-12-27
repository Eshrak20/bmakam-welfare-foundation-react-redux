import { Play } from "lucide-react";
import type { MediaShowcaseCategory } from "../../data/mediaShowcase";

interface MediaGridProps {
  category: MediaShowcaseCategory;
  language: "en" | "bn";
  imagePair: readonly [string, string];
  videoUrls: readonly [string, string];
}

function getYouTubeEmbedUrl(value: string) {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
    if (!["youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(hostname)) return null;

    const segments = url.pathname.split("/").filter(Boolean);
    const videoId = hostname === "youtu.be"
      ? segments[0]
      : segments[0] === "watch"
        ? url.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(segments[0] ?? "")
          ? segments[1]
          : null;

    return videoId && /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
      : null;
  } catch {
    return null;
  }
}

function VideoTile({ url, title, language }: { url: string; title: string; language: "en" | "bn" }) {
  const embedUrl = getYouTubeEmbedUrl(url);
  const missingMessage = language === "bn"
    ? "ভিডিও যোগ করতে .env.local ফাইলে YouTube লিংক দিন"
    : "Add a YouTube link in .env.local to show this video";

  return (
    <article className="media-card">
      <div className="media-card__frame">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="media-card__empty" role="status">
            <span className="media-card__play"><Play size={20} fill="currentColor" aria-hidden="true" /></span>
            <p>{url ? (language === "bn" ? "YouTube লিংকটি সঠিক নয়" : "This YouTube link is not valid") : missingMessage}</p>
          </div>
        )}
      </div>
      <div className="media-card__caption">
        <span className="media-card__type">{language === "bn" ? "ভিডিও" : "VIDEO"}</span>
        <h3>{title}</h3>
      </div>
    </article>
  );
}

function ImageTile({ src, alt, language }: { src: string; alt: string; language: "en" | "bn" }) {
  return (
    <article className="media-card">
      <div className="media-card__frame">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      <div className="media-card__caption">
        <span className="media-card__type">{language === "bn" ? "ছবি" : "PHOTO"}</span>
        <h3>{alt}</h3>
      </div>
    </article>
  );
}

export default function MediaGrid({ category, language, imagePair, videoUrls }: MediaGridProps) {
  const isBangla = language === "bn";
  const videoTitles = isBangla
    ? [`${category.label.bn} — ভিডিও ১`, `${category.label.bn} — ভিডিও ২`]
    : [`${category.label.en} — Video 1`, `${category.label.en} — Video 2`];

  return (
    <div className="media-grid" aria-live="polite">
      <VideoTile url={videoUrls[0]} title={videoTitles[0]} language={language} />
      <ImageTile src={imagePair[0]} alt={isBangla ? `${category.label.bn} — ছবি ১` : `${category.label.en} — Photo 1`} language={language} />
      <VideoTile url={videoUrls[1]} title={videoTitles[1]} language={language} />
      <ImageTile src={imagePair[1]} alt={isBangla ? `${category.label.bn} — ছবি ২` : `${category.label.en} — Photo 2`} language={language} />
    </div>
  );
}
