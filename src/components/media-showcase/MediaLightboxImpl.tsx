import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Download from "yet-another-react-lightbox/plugins/download";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import type { MediaLightboxProps } from "./MediaLightbox";

export default function MediaLightboxImpl({
  images,
  activeIndex,
  onIndexChange,
  onClose,
  labels,
}: MediaLightboxProps) {
  return (
    <Lightbox
      open={activeIndex !== null && images.length > 0}
      close={onClose}
      index={activeIndex ?? 0}
      slides={images.map((image) => ({
        src: image.src,
        alt: image.alt,
        thumbnail: image.thumbnailSrc ?? image.src,
        description: image.caption,
      }))}
      on={{ view: ({ index }) => onIndexChange(index) }}
      plugins={[Captions, Counter, Download, Fullscreen, Slideshow, Thumbnails, Zoom]}
      thumbnails={{ position: "bottom", width: 80, height: 56, borderRadius: 8 }}
      labels={{
        Close: labels.close,
        Previous: labels.previous,
        Next: labels.next,
        Lightbox: labels.image,
        "Photo gallery": labels.image,
        "Zoom in": labels.zoomIn,
        "Zoom out": labels.zoomOut,
        Download: labels.download,
      }}
    />
  );
}
