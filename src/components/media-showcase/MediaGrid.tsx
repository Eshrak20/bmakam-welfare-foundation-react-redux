import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import RichText from "../rich-text/RichText";
import type { MediaAlbum, MediaLanguage, MediaVideo } from "../../features/media/mediaTypes";
import {
  localizedMediaText,
  localizedMediaTitle,
  mediaFileUrl,
  safeYouTubeEmbedUrl,
  untitledFallback,
} from "../../features/media/mediaUtils";

interface MediaGridProps {
  albums: MediaAlbum[];
  videos: MediaVideo[];
  view: "albums" | "videos";
  language: MediaLanguage;
  prefix: string;
  emptyImageAlt: string;
  videoUnavailable: string;
}

function AlbumCard({ album, language, prefix, emptyImageAlt }: {
  album: MediaAlbum;
  language: MediaLanguage;
  prefix: string;
  emptyImageAlt: string;
}) {
  const title = localizedMediaTitle(album, language, untitledFallback(language));
  const cover = mediaFileUrl(album.cover_image ?? album.cover_image_path ?? album.cover_path);
  const description = localizedMediaText(album, "description", language, "");

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#e4e9e1] bg-white shadow-[0_12px_30px_#103e300b] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_#103e3018]">
      <Link className="block h-full text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]" to={`${prefix}/media/albums/${encodeURIComponent(album.slug)}`}>
        <div className="relative aspect-[16/9] overflow-hidden bg-[#e8eee8]">
          {cover
            ? <img src={cover} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            : <div className="grid h-full place-items-center bg-gradient-to-br from-[#eaf0e9] to-[#dce8df] p-5 text-center text-sm font-medium text-[#52635a]" role="img" aria-label={emptyImageAlt}>{emptyImageAlt}</div>}
        </div>
        <div className="p-4 sm:p-5">
          <span className="text-[.66rem] font-black tracking-[.14em] text-[#b47720]">{language === "ar" ? "ألبوم صور" : language === "bn" ? "ছবির অ্যালবাম" : "PHOTO ALBUM"}</span>
          <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-[#103e30] sm:text-lg">{title}</h3>
          {description && <RichText content={description} className="mt-2 text-sm leading-relaxed text-[#52635a] [&_p]:mb-2 [&_p:last-child]:mb-0" />}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#52635a]">
            {album.event_date && <time dateTime={album.event_date}>{album.event_date}</time>}
            {typeof album.images_count === "number" && <span>{album.images_count} {language === "ar" ? "صورة" : language === "bn" ? "টি ছবি" : "photos"}</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}

function VideoCard({ video, language, prefix, videoUnavailable }: {
  video: MediaVideo;
  language: MediaLanguage;
  prefix: string;
  videoUnavailable: string;
}) {
  const title = localizedMediaTitle(video, language, untitledFallback(language, "video"));
  const embedUrl = safeYouTubeEmbedUrl(video.video_type, video.video_id);
  const isUploaded = video.video_type === "upload" || video.video_type === "uploaded";
  const uploadUrl = isUploaded ? mediaFileUrl(video.video_path) : null;
  const thumbnail = mediaFileUrl(video.thumbnail_path);
  const description = localizedMediaText(video, "description", language, "");

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-[#e4e9e1] bg-white shadow-[0_12px_30px_#103e300b]">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#e8eee8]">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : uploadUrl ? (
          <video src={uploadUrl} controls preload="metadata" poster={thumbnail ?? undefined} className="h-full w-full object-cover">
            {videoUnavailable}
          </video>
        ) : (
          <div className="grid h-full content-center justify-items-center gap-3 bg-gradient-to-br from-[#eaf0e9] to-[#dce8df] p-5 text-center text-sm text-[#52635a]" role="status">
            <span className="grid size-12 place-items-center rounded-full border border-[#103e3020] bg-white text-[#b47720] shadow-sm"><Play size={20} fill="currentColor" aria-hidden="true" /></span>
            <p>{videoUnavailable}</p>
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <span className="text-[.66rem] font-black tracking-[.14em] text-[#b47720]">{language === "ar" ? "فيديو" : language === "bn" ? "ভিডিও" : "VIDEO"}</span>
        <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-[#103e30] sm:text-lg">
          <Link className="rounded-sm hover:text-[#b47720] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]" to={`${prefix}/media/videos/${encodeURIComponent(video.slug)}`}>{title}</Link>
        </h3>
        {description && <RichText content={description} className="mt-2 text-sm leading-relaxed text-[#52635a] [&_p]:mb-2 [&_p:last-child]:mb-0" />}
      </div>
    </article>
  );
}

export default function MediaGrid({
  albums,
  videos,
  view,
  language,
  prefix,
  emptyImageAlt,
  videoUnavailable,
}: MediaGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:gap-6">
      {view === "albums"
        ? albums.map((album) => <AlbumCard key={album.id} album={album} language={language} prefix={prefix} emptyImageAlt={emptyImageAlt} />)
        : videos.map((video) => <VideoCard key={video.id} video={video} language={language} prefix={prefix} videoUnavailable={videoUnavailable} />)}
    </div>
  );
}
