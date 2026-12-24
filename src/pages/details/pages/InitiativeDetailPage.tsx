
import { useParams } from "react-router-dom";

import { useAppSelector } from "../../../app/hooks";

import DetailFallback from "../components/DetailFallback";
import DetailLayout from "../components/DetailLayout";

import { initiativeRanges } from "../data/detailRanges";

import usePortfolioParagraphs from "../hooks/usePortfolioParagraphs";

import { sliceContent } from "../utils/sliceContent";

export default function InitiativeDetailPage() {
  const { initiativeId } = useParams();

  const item = (
    useAppSelector((state) => state.initiatives.data) || []
  ).find((initiative) => initiative.id === initiativeId);

  const paragraphs = usePortfolioParagraphs();

  if (!item) return <DetailFallback />;

  return (
    <DetailLayout
      item={item}
      content={sliceContent(paragraphs, initiativeRanges[item.id])}
      isHealthcare={false}
      kind="initiative"
    />
  );
}
