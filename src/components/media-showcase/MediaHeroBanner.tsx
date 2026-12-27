import type { ReactNode } from "react";
import "./MediaHeroBanner.css";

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
    <section className="media-hero" lang={language}>
      <div className="media-shell">
        <span className="media-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
        <span className="media-hero__ornament" aria-hidden="true" />
      </div>
    </section>
  );
}
