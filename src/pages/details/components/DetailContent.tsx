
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
      className={`detail-card ${
        isBangla
          ? "detail-card--bangla"
          : "detail-card--english"
      }`}
    >
      {isBangla ? (
        content.map((paragraph, index) => (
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
