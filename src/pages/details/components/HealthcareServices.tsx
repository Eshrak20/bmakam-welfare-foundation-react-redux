
import { useEffect, useState } from "react";

import type { HealthcareServicesData } from "../types/patient";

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
      className="healthcare-services"
      aria-labelledby="healthcare-services-heading"
    >
      <span className="detail-label">{data.eyebrow}</span>

      <h2 id="healthcare-services-heading">{data.title}</h2>

      <p className="healthcare-services__english-title">
        {data.englishTitle}
      </p>

      <p className="healthcare-services__intro">{data.intro}</p>

      <h3>{data.areasTitle}</h3>

      <ol>
        {data.items.map((service, index) => (
          <li key={`${language}-${index}`}>{service}</li>
        ))}
      </ol>
    </section>
  );
}
