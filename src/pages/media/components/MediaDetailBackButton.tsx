
import { ArrowLeft } from "lucide-react";
import { useMediaDetailBack } from "../hooks/useMediaDetailBack";

interface MediaDetailBackButtonProps {
  label: string;
}

export default function MediaDetailBackButton({
  label,
}: MediaDetailBackButtonProps) {
  const handleBack = useMediaDetailBack();

  return (
    <button
      type="button"
      onClick={handleBack}
      className="sticky top-[7.5rem] z-40 mb-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dfe7dd] bg-[#faf9f5]/95 px-4 font-bold text-[#14513c] shadow-sm backdrop-blur transition hover:border-[#b47720] hover:text-[#b47720] hover:underline hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b47720] sm:top-20"
    >
      <ArrowLeft size={17} aria-hidden="true" />
      {label}
    </button>
  );
}
