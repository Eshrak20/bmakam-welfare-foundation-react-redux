
import { useEffect, useState } from "react";

import type { HealthcareServicesData } from "../types/healthcare";

interface HealthcareServicesProps {
  language: "bn" | "en";
}

export default function HealthcareServices({
  language,
}: HealthcareServicesProps) {
  const [data, setData] = useState<HealthcareServicesData | null>(null);

  useEffect(() => {
    fetch("/data/healthcare-services.json")
      .then(
        (response) =>
          response.json() as Promise<
            Record<string, HealthcareServicesData>
          >,
      )
      .then((content) => {
        setData(content[language] ?? null);
      })
      .catch(() => {
        setData(null);
      });
  }, [language]);

  if (!data) return null;

  return (
    <section
      className="mt-7 rounded-[18px] border border-border bg-gradient-to-br from-background to-secondary p-[clamp(22px,4vw,42px)] shadow-md max-[760px]:rounded-none [&_h2]:my-2.5 [&_h2]:mb-0.5 [&_h2]:text-[clamp(1.8rem,4vw,2.8rem)] [&_h2]:leading-[1.2] [&_h2]:text-primary [&_h2]:[font-family:Georgia,'Noto_Sans_Bengali',serif] [&_h3]:mb-3.5 [&_h3]:mt-7 [&_h3]:text-xl [&_h3]:text-primary"
      aria-labelledby="healthcare-services-heading"
    >
      <span className="mt-[18px] block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">{data.eyebrow}</span>

      <h2 id="healthcare-services-heading">{data.title}</h2>

      <p className="text-[.82rem] font-extrabold tracking-[.08em] text-warning">
        {data.englishTitle}
      </p>

      <p className="mt-[18px] max-w-[850px] leading-[1.75] text-primary/80">{data.intro}</p>

      <h3>{data.areasTitle}</h3>

      <ol className="m-0 grid list-none gap-[13px] p-0">
        {data.items.map((service, index) => (
          <li className="grid grid-cols-[32px_minmax(0,1fr)] items-start gap-3 leading-[1.65] text-primary/80 before:grid before:size-7 before:place-items-center before:rounded-full before:bg-primary before:text-[.78rem] before:font-extrabold before:leading-none before:text-primary-foreground before:content-[counter(list-item)]" key={`${language}-${index}`}>{service}</li>
        ))}
      </ol>
    </section>
  );
}
