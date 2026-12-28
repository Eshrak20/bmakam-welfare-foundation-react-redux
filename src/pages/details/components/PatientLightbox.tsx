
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
      className="fixed inset-0 z-[100] grid place-items-center bg-[#07140fef] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Report photo viewer"
      onClick={onClose}
    >
      <div
        className="absolute left-[22px] right-[22px] top-[18px] z-[2] flex items-center justify-between text-[.82rem] text-secondary"
        onClick={(event) => event.stopPropagation()}
      >
        <span>
          {index + 1} / {photoCount}
        </span>

        <div className="flex items-center gap-[7px] [&_button]:grid [&_button]:size-10 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-white/20 [&_button]:bg-white/5 [&_button]:text-white [&_button]:hover:bg-primary [&_a]:grid [&_a]:size-10 [&_a]:place-items-center [&_a]:rounded-full [&_a]:border [&_a]:border-white/20 [&_a]:bg-white/5 [&_a]:text-white [&_a]:hover:bg-primary">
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
        className="absolute left-6 top-1/2 z-[2] grid size-[52px] -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-primary max-[760px]:left-2.5 max-[760px]:size-[42px] max-[760px]:rounded"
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
        className="grid h-[min(82vh,760px)] w-[min(82vw,1180px)] place-items-center overflow-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={imagePath}
          alt={`${patient.id} report photo ${index + 1}`}
          style={{ transform: `scale(${zoom})` }}
          className="max-h-full max-w-full select-none object-contain transition-transform duration-200"
        />
      </div>

      <button
        type="button"
        className="absolute right-6 top-1/2 z-[2] grid size-[52px] -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-primary max-[760px]:right-2.5 max-[760px]:size-[42px] max-[760px]:rounded"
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
