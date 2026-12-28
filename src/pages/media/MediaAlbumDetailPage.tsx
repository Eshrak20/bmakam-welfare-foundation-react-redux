
import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import type { MediaLightboxImage } from "../../components/media-showcase/MediaLightbox";

import MediaLightbox from "../../components/media-showcase/MediaLightbox";
import MediaPagination from "../../components/media-showcase/MediaPagination";
import RichText from "../../components/rich-text/RichText";

import MediaDetailBackButton from "./components/MediaDetailBackButton";

import { useMediaLanguage } from "./hooks/useMediaLanguage";

import { mediaDetailLabels } from "./constants/mediaDetailLabels";

import {
    fetchMediaAlbumImagesThunk,
    fetchMediaAlbumThunk,
} from "../../features/media/mediaSlice";

import {
    localizedMediaText,
    localizedMediaTitle,
    mediaDirection,
    mediaFileUrl,
    untitledFallback,
} from "../../features/media/mediaUtils";

export default function MediaAlbumDetailPage() {
  const { albumSlug = "" } = useParams<{ albumSlug: string }>();

  const { language } = useMediaLanguage();

  const dispatch = useAppDispatch();

  const { album, images } = useAppSelector((state) => state.media);

  const [pageState, setPageState] = useState({
    slug: albumSlug,
    page: 1,
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const page = pageState.slug === albumSlug ? pageState.page : 1;

  const text = mediaDetailLabels[language];

  const currentAlbum = album.slug === albumSlug ? album.data : null;

  const cover = currentAlbum
    ? mediaFileUrl(
        currentAlbum.cover_image ??
        currentAlbum.cover_image_path ??
        currentAlbum.cover_path
      )
    : null;

  const galleryImages: MediaLightboxImage[] =
    images.status === "succeeded" && images.albumSlug === albumSlug
      ? images.data.flatMap((photo, index) => {
          const src = mediaFileUrl(
            photo.image ?? photo.url ?? photo.image_path ?? photo.path
          );

          if (!src) return [];

          const thumbnailSrc = mediaFileUrl(photo.thumbnail);

          const alt = localizedMediaText(
            photo,
            "alt",
            language,
            `${text.photo} ${
              images.meta?.from
                ? images.meta.from + index
                : index + 1
            }`
          );

          const caption = localizedMediaText(
            photo,
            "caption",
            language,
            ""
          );

          return [
            {
              id: photo.id,
              src,
              alt,
              ...(thumbnailSrc ? { thumbnailSrc } : {}),
              ...(caption ? { caption } : {}),
            },
          ];
        })
      : [];

  useEffect(() => {
    if (albumSlug) {
      dispatch(fetchMediaAlbumThunk(albumSlug));
    }
  }, [dispatch, albumSlug]);

  useEffect(() => {
    if (albumSlug) {
      dispatch(fetchMediaAlbumImagesThunk({ slug: albumSlug, page }));
    }
  }, [dispatch, albumSlug, page]);

  const retryAlbum = () => dispatch(fetchMediaAlbumThunk(albumSlug));

  const retryImages = () =>
    dispatch(fetchMediaAlbumImagesThunk({ slug: albumSlug, page }));

  return (
    <main
      className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14"
      lang={language}
      dir={mediaDirection(language)}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

        <MediaDetailBackButton label={text.back} />

        {album.status === "loading" && album.slug === albumSlug && (
          <p
            className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]"
            role="status"
          >
            {text.loading}
          </p>
        )}

        {album.status === "failed" && album.slug === albumSlug && (
          <div
            className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900"
            role="alert"
          >
            <p>{text.albumError} {album.error}</p>

            <button
              type="button"
              className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100"
              onClick={retryAlbum}
            >
              {text.retry}
            </button>
          </div>
        )}

        {currentAlbum && (
          <>
            <header className="mb-10">
              <span className="text-[.68rem] font-extrabold uppercase tracking-[.15em] text-[#b47720]">
                {text.photos}
              </span>

              <h1 className="mb-3 mt-2 font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl lg:text-5xl">
                {localizedMediaTitle(
                  currentAlbum,
                  language,
                  untitledFallback(language)
                )}
              </h1>

              {localizedMediaText(
                currentAlbum,
                "description",
                language,
                ""
              ) && (
                <RichText
                  content={localizedMediaText(
                    currentAlbum,
                    "description",
                    language,
                    ""
                  )}
                  className="max-w-3xl leading-relaxed text-[#52635a] [&_p]:mb-3 [&_p:last-child]:mb-0"
                />
              )}

              {(currentAlbum.event_date || currentAlbum.event_location) && (
                <dl className="my-6 flex flex-wrap gap-4 sm:gap-8">
                  {currentAlbum.event_date && (
                    <div className="grid gap-1">
                      <dt className="text-xs font-extrabold text-[#8a6b3b]">
                        {text.eventDate}
                      </dt>
                      <dd className="m-0 text-sm text-[#183427]">
                        <time dateTime={currentAlbum.event_date}>
                          {currentAlbum.event_date}
                        </time>
                      </dd>
                    </div>
                  )}

                  {currentAlbum.event_location && (
                    <div className="grid gap-1">
                      <dt className="text-xs font-extrabold text-[#8a6b3b]">
                        {text.location}
                      </dt>
                      <dd className="m-0 text-sm text-[#183427]">
                        {currentAlbum.event_location}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {cover && (
                <img
                  className="mt-6 max-h-[34rem] w-full rounded-2xl bg-[#e8eee8] object-cover shadow-[0_20px_50px_#103e3018]"
                  src={cover}
                  alt={localizedMediaTitle(
                    currentAlbum,
                    language,
                    untitledFallback(language)
                  )}
                />
              )}
            </header>

            <section aria-labelledby="media-album-photos-heading">
              <h2
                id="media-album-photos-heading"
                className="mb-5 text-2xl font-bold text-[#103e30] sm:text-3xl"
              >
                {text.photos}
              </h2>

              {images.status === "loading" &&
                images.albumSlug === albumSlug && (
                  <p
                    className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]"
                    role="status"
                  >
                    {text.loading}
                  </p>
                )}

              {images.status === "failed" &&
                images.albumSlug === albumSlug && (
                  <div
                    className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900"
                    role="alert"
                  >
                    <p>{text.photosError} {images.error}</p>

                    <button
                      type="button"
                      className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100"
                      onClick={retryImages}
                    >
                      {text.retry}
                    </button>
                  </div>
                )}

              {images.status === "succeeded" &&
                images.albumSlug === albumSlug &&
                images.data.length === 0 && (
                  <p
                    className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]"
                    role="status"
                  >
                    {text.noPhotos}
                  </p>
                )}

              {images.status === "succeeded" &&
                images.albumSlug === albumSlug &&
                images.data.length > 0 && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
                      {images.data.map((image, index) => {
                        const src = mediaFileUrl(
                          image.image ??
                          image.url ??
                          image.image_path ??
                          image.path
                        );

                        const alt = localizedMediaText(
                          image,
                          "alt",
                          language,
                          `${text.photo} ${
                            images.meta?.from
                              ? images.meta.from + index
                              : index + 1
                          }`
                        );

                        const caption = localizedMediaText(
                          image,
                          "caption",
                          language,
                          ""
                        );

                        const photoIndex = galleryImages.findIndex(
                          (galleryImage) => galleryImage.id === image.id
                        );

                        return (
                          <button
                            key={image.id}
                            type="button"
                            disabled={!src}
                            onClick={() =>
                              photoIndex >= 0 &&
                              setLightboxIndex(photoIndex)
                            }
                            aria-label={`${text.image}: ${alt}`}
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e4e9e1] bg-[#e8eee8] text-start shadow-[0_10px_26px_#103e3010] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_#103e3022] disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b47720]"
                          >
                            {src ? (
                              <img
                                src={src}
                                alt={alt}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <span className="grid h-full place-items-center text-sm text-[#52635a]">
                                {text.imageUnavailable}
                              </span>
                            )}

                            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />

                            {caption && (
                              <span className="absolute inset-x-0 bottom-0 line-clamp-2 p-4 text-sm font-medium leading-relaxed text-white">
                                {caption}
                              </span>
                            )}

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
                          setPageState({
                            slug: albumSlug,
                            page: nextPage,
                          });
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
