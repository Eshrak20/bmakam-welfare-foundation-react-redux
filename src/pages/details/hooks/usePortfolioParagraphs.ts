import { useEffect, useState } from "react";

export default function usePortfolioParagraphs() {
  const [paragraphs, setParagraphs] = useState<string[]>([]);

  useEffect(() => {
    fetch("/data/portfolio.json")
      .then((response) => response.json())
      .then((data: { paragraphs?: string[] }) => {
        setParagraphs(data.paragraphs || []);
      })
      .catch(() => {
        setParagraphs([]);
      });
  }, []);

  return paragraphs;
}