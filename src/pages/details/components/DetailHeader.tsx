import { motion } from "framer-motion";
import { ArrowLeft, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

interface DetailHeaderProps {
  prefix: string;
  isBangla: boolean;
  kind: "program" | "initiative";
  displayTitle: string;
  displayOverview: string;
  image: string;
}

export default function DetailHeader({
  prefix,
  isBangla,
  kind,
  displayTitle,
  displayOverview,
  image,
}: DetailHeaderProps) {
  const eyebrow =
    kind === "program"
      ? isBangla
        ? "বি-মাকাম কর্মসূচি"
        : "B-MAKAM PROGRAM"
      : isBangla
        ? "বি-মাকাম উদ্যোগ"
        : "B-MAKAM INITIATIVE";

  return (
    <div className="mx-auto mb-4 w-full md:mb-7">
      {/* Back link */}


      {/* Header card */}
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-5 grid overflow-hidden rounded-2xl border border-[#dfe6dc] bg-white shadow-[0_18px_46px_#103e3012] sm:mt-6 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* Copy side */}

        <div className="relative flex flex-col justify-center gap-5 overflow-hidden p-5 sm:gap-6 sm:p-8 lg:p-10">
          {/* Soft decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#b47720]/15 blur-3xl"
          />

          {/* Badge row */}
          <div className="relative flex flex-wrap items-center gap-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#103e30] to-[#176148] text-[#f5d58c] shadow-md shadow-[#103e30]/20 sm:size-10">
              <HeartPulse size={19} strokeWidth={1.8} />
            </span>

            <span className="inline-flex min-h-9 items-center rounded-full bg-[#edf1e8] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#103e30] ring-1 ring-inset ring-[#dfe6dc] sm:text-[11px]">
              {eyebrow}
            </span>

            <Link
              to={prefix}
              className="group inline-flex min-h-9 items-center gap-2 rounded-full border border-[#dfe6dc] bg-white/80 px-4 py-2 text-xs font-bold text-[#52635a] shadow-sm backdrop-blur transition-all duration-200 hover:-translate-x-0.5 hover:border-[#b47720] hover:text-[#103e30] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b47720] focus-visible:ring-offset-2 sm:text-sm"
            >
              <ArrowLeft
                size={14}
                className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              {isBangla ? "হোমে ফিরে যান" : "Back to home"}
            </Link>
          </div>

          {/* Title */}
          <h1
            className="relative text-[1.75rem] font-medium leading-[1.4] tracking-tight text-[#103e30] sm:text-[2.25rem] sm:leading-[1.35] lg:text-[2.5rem]"
            style={{ fontFamily: 'Georgia, "Noto Sans Bengali", serif' }}
          >
            {displayTitle}
          </h1>

          {/* Gold accent */}
          <span
            aria-hidden="true"
            className="relative block h-1 max-w-prose rounded-full bg-[#b47720]"
          />

          {/* Overview */}
          <p className="relative max-w-prose text-sm leading-7 text-[#52635a] sm:text-base sm:leading-8">
            {displayOverview}
          </p>
        </div>


        {/* Image side */}
        <div className="relative min-h-[200px] sm:min-h-[260px] lg:min-h-[340px]">
          <div
            role="img"
            aria-label={displayTitle}
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-[1.03]"
            style={{ backgroundImage: `url(${image})` }}
          />
          {/* Gradient veil — green-tinted, direction flips on lg */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#103e30]/50 via-[#103e30]/0 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-white/10"
          />
        </div>
      </motion.header>
    </div>
  );
}