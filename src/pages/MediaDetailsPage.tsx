import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import MediaLightbox from "../components/media-showcase/MediaLightbox";
import type { MediaLightboxImage } from "../components/media-showcase/MediaLightbox";
import MediaPagination from "../components/media-showcase/MediaPagination";
import RichText from "../components/rich-text/RichText";
import {
  fetchMediaAlbumImagesThunk,
  fetchMediaAlbumThunk,
  fetchMediaVideoThunk,
} from "../features/media/mediaSlice";
import type { MediaLanguage } from "../features/media/mediaTypes";
import {
  localizedMediaText,
  localizedMediaTitle,
  mediaDirection,
  mediaFileUrl,
  safeYouTubeEmbedUrl,
  untitledFallback,
} from "../features/media/mediaUtils";

const labels = {
  en: {
    back: "Back to media",
    photos: "Photographs",
    loading: "Loading…",
    noPhotos: "There are no photographs in this album.",
    imageUnavailable: "Photograph unavailable",
    photo: "Photo",
    eventDate: "Event date",
    location: "Location",
    retry: "Try again",
    albumError: "This album could not be loaded.",
    photosError: "Photographs could not be loaded.",
    videoError: "This video could not be loaded.",
    videoUnavailable: "This video is currently unavailable.",
    close: "Close image viewer",
    previous: "Previous image",
    next: "Next image",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetZoom: "Reset zoom",
    download: "Download image",
    image: "Album image viewer",
  },
  bn: {
    back: "মিডিয়ায় ফিরে যান",
    photos: "ছবি",
    loading: "লোড হচ্ছে…",
    noPhotos: "এই অ্যালবামে কোনো ছবি নেই।",
    imageUnavailable: "ছবিটি পাওয়া যায়নি",
    photo: "ছবি",
    eventDate: "অনুষ্ঠানের তারিখ",
    location: "স্থান",
    retry: "আবার চেষ্টা করুন",
    albumError: "অ্যালবামটি লোড করা যায়নি।",
    photosError: "ছবিগুলো লোড করা যায়নি।",
    videoError: "ভিডিওটি লোড করা যায়নি।",
    videoUnavailable: "এই ভিডিওটি বর্তমানে পাওয়া যাচ্ছে না।",
    close: "ছবি দেখার উইন্ডো বন্ধ করুন",
    previous: "আগের ছবি",
    next: "পরের ছবি",
    zoomIn: "বড় করে দেখুন",
    zoomOut: "ছোট করে দেখুন",
    resetZoom: "আকার স্বাভাবিক করুন",
    download: "ছবি ডাউনলোড",
    image: "অ্যালবামের ছবি দেখার উইন্ডো",
  },
  ar: {
    back: "العودة إلى الوسائط",
    photos: "الصور",
    loading: "جارٍ التحميل…",
    noPhotos: "لا توجد صور في هذا الألبوم.",
    imageUnavailable: "الصورة غير متاحة",
    photo: "صورة",
    eventDate: "تاريخ الفعالية",
    location: "الموقع",
    retry: "إعادة المحاولة",
    albumError: "تعذر تحميل هذا الألبوم.",
    photosError: "تعذر تحميل الصور.",
    videoError: "تعذر تحميل هذا الفيديو.",
    videoUnavailable: "هذا الفيديو غير متاح حاليًا.",
    close: "إغلاق عارض الصور",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    resetZoom: "إعادة ضبط التكبير",
    download: "تنزيل الصورة",
    image: "عارض صور الألبوم",
  },
} satisfies Record<MediaLanguage, Record<string, string>>;

function useMediaLanguage(): { language: MediaLanguage; prefix: string } {
  const { lang = "en" } = useParams<{ lang: string }>();
  const language = lang === "bn" || lang === "ar" ? lang : "en";
  return { language, prefix: `/${lang}` };
}

export function MediaAlbumDetailPage() {
  const { albumSlug = "" } = useParams<{ albumSlug: string }>();
  const { language, prefix } = useMediaLanguage();
  const dispatch = useAppDispatch();
  const { album, images } = useAppSelector((state) => state.media);
  const [pageState, setPageState] = useState({ slug: albumSlug, page: 1 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const page = pageState.slug === albumSlug ? pageState.page : 1;
  const text = labels[language];
  const currentAlbum = album.slug === albumSlug ? album.data : null;
  const cover = currentAlbum
    ? mediaFileUrl(currentAlbum.cover_image ?? currentAlbum.cover_image_path ?? currentAlbum.cover_path)
    : null;
  const galleryImages: MediaLightboxImage[] = images.status === "succeeded" && images.albumSlug === albumSlug
    ? images.data.flatMap((photo, index) => {
      const src = mediaFileUrl(photo.image ?? photo.url ?? photo.image_path ?? photo.path);
      if (!src) return [];
      const thumbnailSrc = mediaFileUrl(photo.thumbnail);
      const alt = localizedMediaText(photo, "alt", language, `${text.photo} ${images.meta?.from ? images.meta.from + index : index + 1}`);
      const caption = localizedMediaText(photo, "caption", language, "");
      return [{ id: photo.id, src, alt, ...(thumbnailSrc ? { thumbnailSrc } : {}), ...(caption ? { caption } : {}) }];
    })
    : [];

  useEffect(() => {
    if (albumSlug) dispatch(fetchMediaAlbumThunk(albumSlug));
  }, [dispatch, albumSlug]);

  useEffect(() => {
    if (albumSlug) dispatch(fetchMediaAlbumImagesThunk({ slug: albumSlug, page }));
  }, [dispatch, albumSlug, page]);

  const retryAlbum = () => dispatch(fetchMediaAlbumThunk(albumSlug));
  const retryImages = () => dispatch(fetchMediaAlbumImagesThunk({ slug: albumSlug, page }));

  return (
    <main className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14" lang={language} dir={mediaDirection(language)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link className="mb-6 inline-flex items-center gap-2 rounded-md font-bold text-[#14513c] no-underline hover:text-[#b47720] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]" to={`${prefix}/media`}><ArrowLeft size={17} aria-hidden="true" />{text.back}</Link>
        {album.status === "loading" && album.slug === albumSlug && <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>}
        {album.status === "failed" && album.slug === albumSlug && (
          <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
            <p>{text.albumError} {album.error}</p>
            <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={retryAlbum}>{text.retry}</button>
          </div>
        )}
        {currentAlbum && (
          <>
            <header className="mb-10">
              <span className="text-[.68rem] font-extrabold uppercase tracking-[.15em] text-[#b47720]">{text.photos}</span>
              <h1 className="mb-3 mt-2 font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl lg:text-5xl">{localizedMediaTitle(currentAlbum, language, untitledFallback(language))}</h1>
              {localizedMediaText(currentAlbum, "description", language, "") && (
                <RichText content={localizedMediaText(currentAlbum, "description", language, "")} className="max-w-3xl leading-relaxed text-[#52635a] [&_p]:mb-3 [&_p:last-child]:mb-0" />
              )}
              {(currentAlbum.event_date || currentAlbum.event_location) && (
                <dl className="my-6 flex flex-wrap gap-4 sm:gap-8">
                  {currentAlbum.event_date && (
                    <div className="grid gap-1"><dt className="text-xs font-extrabold text-[#8a6b3b]">{text.eventDate}</dt><dd className="m-0 text-sm text-[#183427]"><time dateTime={currentAlbum.event_date}>{currentAlbum.event_date}</time></dd></div>
                  )}
                  {currentAlbum.event_location && (
                    <div className="grid gap-1"><dt className="text-xs font-extrabold text-[#8a6b3b]">{text.location}</dt><dd className="m-0 text-sm text-[#183427]">{currentAlbum.event_location}</dd></div>
                  )}
                </dl>
              )}
              {cover && (
                <img
                  className="mt-6 max-h-[34rem] w-full rounded-2xl bg-[#e8eee8] object-cover shadow-[0_20px_50px_#103e3018]"
                  src={cover}
                  alt={localizedMediaTitle(currentAlbum, language, untitledFallback(language))}
                />
              )}
            </header>
            <section aria-labelledby="media-album-photos-heading">
              <h2 id="media-album-photos-heading" className="mb-5 text-2xl font-bold text-[#103e30] sm:text-3xl">{text.photos}</h2>
              {images.status === "loading" && images.albumSlug === albumSlug && <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>}
              {images.status === "failed" && images.albumSlug === albumSlug && (
                <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
                  <p>{text.photosError} {images.error}</p>
                  <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={retryImages}>{text.retry}</button>
                </div>
              )}
              {images.status === "succeeded" && images.albumSlug === albumSlug && images.data.length === 0 && (
                <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.noPhotos}</p>
              )}
              {images.status === "succeeded" && images.albumSlug === albumSlug && images.data.length > 0 && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
                    {images.data.map((image, index) => {
                      const src = mediaFileUrl(image.image ?? image.url ?? image.image_path ?? image.path);
                      const alt = localizedMediaText(image, "alt", language, `${text.photo} ${images.meta?.from ? images.meta.from + index : index + 1}`);
                      const caption = localizedMediaText(image, "caption", language, "");
                      const photoIndex = galleryImages.findIndex((galleryImage) => galleryImage.id === image.id);
                      return (
                        <button
                          key={image.id}
                          type="button"
                          disabled={!src}
                          onClick={() => photoIndex >= 0 && setLightboxIndex(photoIndex)}
                          aria-label={`${text.image}: ${alt}`}
                          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e4e9e1] bg-[#e8eee8] text-start shadow-[0_10px_26px_#103e3010] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_#103e3022] disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b47720]"
                        >
                          {src
                            ? <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            : <span className="grid h-full place-items-center text-sm text-[#52635a]">{text.imageUnavailable}</span>}
                          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                          {caption && <span className="absolute inset-x-0 bottom-0 line-clamp-2 p-4 text-sm font-medium leading-relaxed text-white">{caption}</span>}
                          <span className="sr-only">{text.zoomIn}</span>
                        </button>
                      );
                    })}
                  </div>
                  <MediaLightbox
                    images={galleryImages}
                    activeIndex={lightboxIndex}
                    onIndexChange={setLightboxIndex}
                    onClose={() => setLightboxIndex(null)}
                    labels={text}
                  />
                  {images.meta && images.links && (
                    <MediaPagination
                      meta={images.meta}
                      links={images.links}
                      language={language}
                      onPageChange={(nextPage) => {
                        setLightboxIndex(null);
                        setPageState({ slug: albumSlug, page: nextPage });
                      }}
                    />
                  )}
                </>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export function MediaVideoDetailPage() {
  const { videoSlug = "" } = useParams<{ videoSlug: string }>();
  const { language, prefix } = useMediaLanguage();
  const dispatch = useAppDispatch();
  const videoState = useAppSelector((state) => state.media.video);
  const currentVideo = videoState.slug === videoSlug ? videoState.data : null;
  const text = labels[language];

  useEffect(() => {
    if (videoSlug) dispatch(fetchMediaVideoThunk(videoSlug));
  }, [dispatch, videoSlug]);

  return (
    <main className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14" lang={language} dir={mediaDirection(language)}>
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link className="mb-6 inline-flex items-center gap-2 rounded-md font-bold text-[#14513c] no-underline hover:text-[#b47720] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]" to={`${prefix}/media`}><ArrowLeft size={17} aria-hidden="true" />{text.back}</Link>
        {videoState.status === "loading" && videoState.slug === videoSlug && <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>}
        {videoState.status === "failed" && videoState.slug === videoSlug && (
          <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
            <p>{text.videoError} {videoState.error}</p>
            <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600" onClick={() => dispatch(fetchMediaVideoThunk(videoSlug))}>{text.retry}</button>
          </div>
        )}
        {currentVideo && (
          <article>
            <h1 className="mb-3 font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl lg:text-5xl">{localizedMediaTitle(currentVideo, language, untitledFallback(language, "video"))}</h1>
            {localizedMediaText(currentVideo, "description", language, "") && (
              <RichText content={localizedMediaText(currentVideo, "description", language, "")} className="max-w-3xl leading-relaxed text-[#52635a] [&_p]:mb-3 [&_p:last-child]:mb-0" />
            )}
            <div className="mt-6 aspect-video overflow-hidden rounded-2xl bg-[#e8eee8] shadow-[0_20px_50px_#103e3018]">
              {safeYouTubeEmbedUrl(currentVideo.video_type, currentVideo.video_id) ? (
                <iframe
                  src={safeYouTubeEmbedUrl(currentVideo.video_type, currentVideo.video_id) ?? undefined}
                  title={localizedMediaTitle(currentVideo, language, untitledFallback(language, "video"))}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              ) : (currentVideo.video_type === "upload" || currentVideo.video_type === "uploaded") && currentVideo.video_path && mediaFileUrl(currentVideo.video_path) ? (
                <video src={mediaFileUrl(currentVideo.video_path) ?? undefined} controls preload="metadata" className="h-full w-full object-contain">
                  {text.videoUnavailable}
                </video>
              ) : (
                <p className="grid h-full place-items-center p-5 text-sm text-[#52635a]" role="status">{text.videoUnavailable}</p>
              )}
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
