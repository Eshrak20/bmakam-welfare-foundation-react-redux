import type { ReactNode } from "react";

interface MediaHeroBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  language: string;
  children?: ReactNode;
}

export default function MediaHeroBanner({
  eyebrow,
  title,
  description,
  language,
  children,
}: MediaHeroBannerProps) {
  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_86%_20%,#ffffff1b_0,transparent_34%),linear-gradient(118deg,#103e30_0%,#14513c_58%,#1a6548_100%)] py-14 text-start text-white sm:py-20 lg:py-24"
      lang={language}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-[.7rem] font-extrabold uppercase leading-relaxed tracking-[.15em] text-[#f5d58c]">{eyebrow}</span>
        <h1 className="mb-3 mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight tracking-[-.045em] text-white sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#deebe2] sm:text-lg">{description}</p>
        {children}
        <div className="pointer-events-none absolute -bottom-48 end-0 -z-10 size-80 rounded-full border border-white/15 sm:-bottom-44 sm:end-[3%] sm:size-[22rem]" aria-hidden="true">
          <div className="absolute inset-7 rounded-full border border-white/10">
            <div className="absolute inset-7 rounded-full border border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
