
import {
    ChevronLeft,
    ChevronRight,
    Download,
    Minus,
    Plus,
    RotateCcw,
    X,
} from "lucide-react";
import { useEffect, useState } from "react";

import type { PatientRecord } from "../types/patient";

interface PatientLightboxProps {
  patient: PatientRecord;
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function PatientLightbox({
  patient,
  index,
  onClose,
  onChange,
}: PatientLightboxProps) {
  const [zoom, setZoom] = useState(1);

  const photoCount = patient.reportPhotos.length;
  const photo = patient.reportPhotos[index];

  const imagePath = `/images/patient/${patient.folder}/${photo}`;

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();

      if (event.key === "ArrowLeft") {
        onChange((index - 1 + photoCount) % photoCount);
      }

      if (event.key === "ArrowRight") {
        onChange((index + 1) % photoCount);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [index, onChange, onClose, photoCount]);

  return (
    <div
      className="patient-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Report photo viewer"
      onClick={onClose}
    >
      <div
        className="patient-lightbox__topbar"
        onClick={(event) => event.stopPropagation()}
      >
        <span>
          {index + 1} / {photoCount}
        </span>

        <div>
          <button
            type="button"
            onClick={() =>
              setZoom((value) => Math.max(0.5, value - 0.25))
            }
            aria-label="Zoom out"
          >
            <Minus size={18} />
          </button>

          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
          >
            <RotateCcw size={17} />
          </button>

          <button
            type="button"
            onClick={() =>
              setZoom((value) => Math.min(3, value + 0.25))
            }
            aria-label="Zoom in"
          >
            <Plus size={18} />
          </button>

          <a href={imagePath} download aria-label="Download photo">
            <Download size={17} />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="patient-lightbox__arrow patient-lightbox__arrow--left"
        onClick={(event) => {
          event.stopPropagation();
          onChange((index - 1 + photoCount) % photoCount);
          setZoom(1);
        }}
        aria-label="Previous photo"
      >
        <ChevronLeft size={30} />
      </button>

      <div
        className="patient-lightbox__canvas"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={imagePath}
          alt={`${patient.id} report photo ${index + 1}`}
          style={{ transform: `scale(${zoom})` }}
        />
      </div>

      <button
        type="button"
        className="patient-lightbox__arrow patient-lightbox__arrow--right"
        onClick={(event) => {
          event.stopPropagation();
          onChange((index + 1) % photoCount);
          setZoom(1);
        }}
        aria-label="Next photo"
      >
        <ChevronRight size={30} />
      </button>
    </div>
  );
}
