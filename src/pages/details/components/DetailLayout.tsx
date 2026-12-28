
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { initiativeImages, programImages } from "../../../data/visuals";
import type { Initiative, Program } from "../../../types";
import { englishDetails } from "../data/englishDetails";

import DetailActions from "./DetailActions";
import DetailContent from "./DetailContent";
import DetailHeader from "./DetailHeader";
import DetailInformationSections from "./DetailInformationSections";
import HealthcareServices from "./HealthcareServices";
import PatientDirectory from "./PatientDirectory";

interface DetailLayoutProps {
  item: Program | Initiative;
  content: string[];
  isHealthcare: boolean;
  kind: "program" | "initiative";
}

export default function DetailLayout({
  item,
  content,
  isHealthcare,
  kind,
}: DetailLayoutProps) {
  const id = item.id;
  const detail = englishDetails[id];

  const { lang = "en" } = useParams();
  const { t } = useTranslation("home");

  const prefix = `/${lang}`;
  const isBangla = lang === "bn";

  const image =
    kind === "program"
      ? programImages[id]
      : initiativeImages[id] || programImages[id];

  const displayTitle = isBangla
    ? t(item.titleKey)
    : detail?.title ?? t(item.titleKey);

  const displayOverview = isBangla
    ? t(item.descriptionKey)
    : detail?.overview ?? t(item.descriptionKey);

  return (
    <div className="min-h-full bg-background px-5 pb-[90px] pt-[42px] text-left text-primary max-[760px]:px-0">
      <div className="mx-auto w-full max-w-[1440px]">
        <DetailHeader
          prefix={prefix}
          isBangla={isBangla}
          kind={kind}
          displayTitle={displayTitle}
          displayOverview={displayOverview}
          image={image}
        />

        <DetailContent
          id={id}
          content={content}
          isBangla={isBangla}
          displayOverview={displayOverview}
        />
        {isHealthcare && (
          <HealthcareServices
            language={isBangla ? "bn" : "en"}
          />
        )}

        {!isBangla && (
          <DetailInformationSections id={id} />
        )}

        {isHealthcare && <PatientDirectory />}



        <DetailActions
          prefix={prefix}
          isBangla={isBangla}
        />
      </div>
    </div>
  );
}
