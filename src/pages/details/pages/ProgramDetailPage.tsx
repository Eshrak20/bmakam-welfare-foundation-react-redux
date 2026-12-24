
import { useParams } from "react-router-dom";

import { useAppSelector } from "../../../app/hooks";

import DetailFallback from "../components/DetailFallback";
import DetailLayout from "../components/DetailLayout";

import { programRanges } from "../data/detailRanges";

import usePortfolioParagraphs from "../hooks/usePortfolioParagraphs";

import { sliceContent } from "../utils/sliceContent";

export default function ProgramDetailPage() {
  const { programId } = useParams();

  const item = (
    useAppSelector((state) => state.programs.data) || []
  ).find((program) => program.id === programId);

  const paragraphs = usePortfolioParagraphs();

  if (!item) return <DetailFallback />;

  return (
    <DetailLayout
      item={item}
      content={sliceContent(paragraphs, programRanges[item.id])}
      isHealthcare={item.id === "healthcare"}
      kind="program"
    />
  );
}
