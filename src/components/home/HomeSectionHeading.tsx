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
    <div className="mb-6 flex items-end justify-between gap-5 max-[550px]:flex-col max-[550px]:items-start max-[550px]:gap-[14px]">
      <div className="min-w-0">
        {eyebrow && <p className="mb-2 text-xs font-extrabold uppercase tracking-[.14em] text-warning">{eyebrow}</p>}

        <h2
          id={id}
          className="text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.05] text-primary [font-family:Georgia,'Noto_Sans_Bengali',serif] [&:lang(bn)]:leading-[1.3] [&:lang(bn)]:tracking-[-.015em]"
        >
          {title}
        </h2>

        {/* <RichText content={subtitle} className="mt-2 text-muted-foreground [&_p]:m-0" /> */}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}