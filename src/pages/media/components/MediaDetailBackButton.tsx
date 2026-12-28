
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
      className="mb-6 inline-flex items-center gap-2 rounded-md font-bold text-[#14513c] hover:text-[#b47720] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]"
    >
      <ArrowLeft size={17} aria-hidden="true" />
      {label}
    </button>
  );
}
