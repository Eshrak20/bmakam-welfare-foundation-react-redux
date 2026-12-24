import type { ReactNode } from "react";

interface HomeSectionHeadingProps {
  id: string;
  title: string;
  subtitle: string;
  eyebrow?: string;
  action?: ReactNode;
}

export default function HomeSectionHeading({
  id,
  title,
  subtitle,
  eyebrow,
  action,
}: HomeSectionHeadingProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-5">
      <div className="min-w-0">
        {eyebrow && <p className="home-kicker">{eyebrow}</p>}

        <h2
          id={id}
          className="text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.05]"
        >
          {title}
        </h2>

        <p className="mt-2 text-[var(--home-muted)]">{subtitle}</p>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}