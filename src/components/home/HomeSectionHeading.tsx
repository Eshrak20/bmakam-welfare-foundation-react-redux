import type { ReactNode } from "react";

interface HomeSectionHeadingProps {
  id: string;
  title: string;
  subtitle: string;
  eyebrow?: string;
  action?: ReactNode;
}

export default function HomeSectionHeading({ id, title, subtitle, eyebrow, action }: HomeSectionHeadingProps) {
  return (
    <div className="home-section-heading">
      <div>
        {eyebrow && <p className="home-kicker">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
