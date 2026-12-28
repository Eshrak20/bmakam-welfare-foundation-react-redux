
interface DetailContentProps {
  id: string;
  content: string[];
  isBangla: boolean;
  displayOverview: string;
}

export default function DetailContent({
  id,
  content,
  isBangla,
  displayOverview,
}: DetailContentProps) {
  return (
    <article
      className={`rounded-[20px] border border-border bg-card p-[clamp(26px,4vw,44px)] shadow-sm max-[760px]:rounded-none [&_p]:mt-[13px] [&_p]:leading-[1.8] ${isBangla
          ? "font-bangla text-base [&_p+p]:border-t [&_p+p]:border-muted [&_p+p]:pt-4"
          : "max-w-[920px] text-muted-foreground [&_h2]:mt-4 [&_h2]:text-[1.3rem] [&_h2]:text-primary"
        }`}
    >
      {isBangla ? (
        content.slice(1).map((paragraph, index) => (
          <p key={`${id}-${index}`}>{paragraph}</p>
        ))
      ) : (
        <>
          <p>{displayOverview}</p>
          <p>
            Implementation is subject to qualified professionals,
            applicable law, evidence-based standards and relevant
            regulatory approvals.
          </p>
        </>
      )}
    </article>
  );
}
