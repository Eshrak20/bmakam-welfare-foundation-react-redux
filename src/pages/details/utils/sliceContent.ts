export function sliceContent(
  paragraphs: string[],
  range?: [string, string],
): string[] {
  if (!range) return [];

  const start = paragraphs.findIndex(
    (paragraph) => paragraph === range[0],
  );

  const end = paragraphs.findIndex(
    (paragraph, index) =>
      index > start && paragraph === range[1],
  );

  return paragraphs.slice(
    start < 0 ? 0 : start,
    end < 0 ? undefined : end,
  );
}