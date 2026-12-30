import { lazy, Suspense } from "react";
import type { MediaLightboxLabels } from "./mediaLightboxLabels";

const MediaLightboxImpl = lazy(() => import("./MediaLightboxImpl"));

export interface MediaLightboxImage {
  id: number | string;
  src: string;
  thumbnailSrc?: string;
  alt: string;
  caption?: string;
}

export interface MediaLightboxProps {
  images: MediaLightboxImage[];
  activeIndex: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  labels: MediaLightboxLabels;
}

export default function MediaLightbox(props: MediaLightboxProps) {
  if (props.activeIndex === null || props.images.length === 0) return null;

  return (
    <Suspense fallback={null}>
      <MediaLightboxImpl {...props} />
    </Suspense>
  );
}
