
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import RichText from "../../components/rich-text/RichText";

import MediaDetailBackButton from "./components/MediaDetailBackButton";

import { useMediaLanguage } from "./hooks/useMediaLanguage";

import { mediaDetailLabels } from "./constants/mediaDetailLabels";

import { fetchMediaVideoThunk } from "../../features/media/mediaSlice";

import {
    localizedMediaText,
    localizedMediaTitle,
    mediaDirection,
    mediaFileUrl,
    safeYouTubeEmbedUrl,
    untitledFallback,
} from "../../features/media/mediaUtils";

export default function MediaVideoDetailPage() {
  const { videoSlug = "" } = useParams<{ videoSlug: string }>();

  const { language } = useMediaLanguage();

  const dispatch = useAppDispatch();

  const videoState = useAppSelector((state) => state.media.video);

  const currentVideo =
    videoState.slug === videoSlug ? videoState.data : null;

  const text = mediaDetailLabels[language];

  useEffect(() => {
    if (videoSlug) {
      dispatch(fetchMediaVideoThunk(videoSlug));
    }
  }, [dispatch, videoSlug]);

  return (
    <main
      className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14"
      lang={language}
      dir={mediaDirection(language)}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">

        <MediaDetailBackButton label={text.back} />

        {videoState.status === "loading" &&
          videoState.slug === videoSlug && (
            <p
              className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]"
              role="status"
            >
              {text.loading}
            </p>
          )}

        {videoState.status === "failed" &&
          videoState.slug === videoSlug && (
            <div
              className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900"
              role="alert"
            >
              <p>{text.videoError} {videoState.error}</p>

              <button
                type="button"
                className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100"
                onClick={() =>
                  dispatch(fetchMediaVideoThunk(videoSlug))
                }
              >
                {text.retry}
              </button>
            </div>
          )}

        {currentVideo && (
          <article>
            <h1 className="mb-3 font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl lg:text-5xl">
              {localizedMediaTitle(
                currentVideo,
                language,
                untitledFallback(language, "video")
              )}
            </h1>

            {localizedMediaText(
              currentVideo,
              "description",
              language,
              ""
            ) && (
              <RichText
                content={localizedMediaText(
                  currentVideo,
                  "description",
                  language,
                  ""
                )}
                className="max-w-3xl leading-relaxed text-[#52635a] [&_p]:mb-3 [&_p:last-child]:mb-0"
              />
            )}

            <div className="mt-6 aspect-video overflow-hidden rounded-2xl bg-[#e8eee8] shadow-[0_20px_50px_#103e3018]">

              {safeYouTubeEmbedUrl(
                currentVideo.video_type,
                currentVideo.video_id
              ) ? (
                <iframe
                  src={
                    safeYouTubeEmbedUrl(
                      currentVideo.video_type,
                      currentVideo.video_id
                    ) ?? undefined
                  }
                  title={localizedMediaTitle(
                    currentVideo,
                    language,
                    untitledFallback(language, "video")
                  )}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              ) : (
                (
                  currentVideo.video_type === "upload" ||
                  currentVideo.video_type === "uploaded"
                ) &&
                currentVideo.video_path &&
                mediaFileUrl(currentVideo.video_path)
              ) ? (
                <video
                  src={
                    mediaFileUrl(currentVideo.video_path) ?? undefined
                  }
                  controls
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  {text.videoUnavailable}
                </video>
              ) : (
                <p
                  className="grid h-full place-items-center p-5 text-sm text-[#52635a]"
                  role="status"
                >
                  {text.videoUnavailable}
                </p>
              )}

            </div>
          </article>
        )}
      </div>
    </main>
  );
}
