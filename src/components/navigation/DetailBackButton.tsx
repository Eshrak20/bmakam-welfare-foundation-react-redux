import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import useDetailBack from "../../app/useDetailBack";

interface DetailBackButtonProps {
  fallbackPath: string;
  children: ReactNode;
  className?: string;
}

export default function DetailBackButton({
  fallbackPath,
  children,
  className = "",
}: DetailBackButtonProps) {
  const goBack = useDetailBack(fallbackPath);

  return (
    <button
      type="button"
      onClick={goBack}
      className={`sticky top-[7.5rem] z-40 mb-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border/80 bg-background/95 px-4 text-start font-bold shadow-sm backdrop-blur transition hover:border-primary/40 hover:shadow-md hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:top-20 ${className}`.trim()}
    >
      <ArrowLeft size={17} aria-hidden="true" />
      {children}
    </button>
  );
}
