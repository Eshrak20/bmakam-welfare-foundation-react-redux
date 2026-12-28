import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowDownToLine, ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

export interface MediaLightboxImage {
  id: number | string;
  src: string;
  thumbnailSrc?: string;
  alt: string;
  caption?: string;
}

interface MediaLightboxProps {
  images: MediaLightboxImage[];
  activeIndex: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  labels: {
    close: string;
    previous: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    download: string;
    image: string;
  };
}

export default function MediaLightbox({
  images,
  activeIndex,
  onIndexChange,
  onClose,
  labels,
}: MediaLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(1);
  const isOpen = activeIndex !== null && images.length > 0;
  const imageIndex = activeIndex ?? 0;
  const image = isOpen && imageIndex < images.length ? images[imageIndex] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [activeIndex, isOpen]);

  const navigate = (direction: -1 | 1) => {
    if (activeIndex === null || images.length < 2) return;
    setZoom(1);
    onIndexChange((activeIndex + direction + images.length) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigate(1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.image}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80 open:flex open:flex-col"
    >
      {image && (
        <>
          <header className="flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 sm:px-7">
            <p className="min-w-0 truncate text-sm font-medium text-white/75">
              {imageIndex + 1} / {images.length}{image.caption ? ` · ${image.caption}` : ""}
            </p>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={image.src}
                download
                aria-label={labels.download}
                title={labels.download}
                className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowDownToLine size={19} aria-hidden="true" />
              </a>
              <button
                type="button"
                aria-label={labels.zoomOut}
                title={labels.zoomOut}
                onClick={() => setZoom((current) => Math.max(1, current - 0.5))}
                disabled={zoom <= 1}
                className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ZoomOut size={19} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={labels.zoomIn}
                title={labels.zoomIn}
                onClick={() => setZoom((current) => Math.min(2.5, current + 0.5))}
                disabled={zoom >= 2.5}
                className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ZoomIn size={19} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={labels.resetZoom}
                title={labels.resetZoom}
                onClick={() => setZoom(1)}
                className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RotateCcw size={17} aria-hidden="true" />
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={labels.close}
                title={labels.close}
                onClick={onClose}
                className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </header>
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-12 py-4 sm:px-20">
            {images.length > 1 && (
              <button
                type="button"
                aria-label={labels.previous}
                onClick={() => navigate(-1)}
                className="absolute start-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white shadow-lg transition hover:bg-white/20 sm:start-5 sm:size-12"
              >
                <ChevronLeft size={25} aria-hidden="true" />
              </button>
            )}
            <img
              src={image.src}
              alt={image.alt}
              className={`max-h-full max-w-full select-none object-contain transition-transform duration-200 ${zoom === 1 ? "scale-100" : zoom === 1.5 ? "scale-150" : zoom === 2 ? "scale-200" : "scale-[2.5]"}`}
              draggable={false}
            />
            {images.length > 1 && (
              <button
                type="button"
                aria-label={labels.next}
                onClick={() => navigate(1)}
                className="absolute end-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white shadow-lg transition hover:bg-white/20 sm:end-5 sm:size-12"
              >
                <ChevronRight size={25} aria-hidden="true" />
              </button>
            )}
          </div>
          {images.length > 1 && (
            <nav aria-label={labels.image} className="flex shrink-0 justify-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
              {images.map((thumb, index) => (
                <button
                  key={thumb.id}
                  type="button"
                  aria-label={`${labels.image} ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => {
                    setZoom(1);
                    onIndexChange(index);
                  }}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-14 sm:w-20 ${index === activeIndex ? "border-white opacity-100" : "border-transparent opacity-55 hover:opacity-90"}`}
                >
                  <img src={thumb.thumbnailSrc ?? thumb.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </nav>
          )}
        </>
      )}
    </dialog>
  );
}
