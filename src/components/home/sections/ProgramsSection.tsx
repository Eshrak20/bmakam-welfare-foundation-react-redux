
import {
  BookOpen,
  BrainCircuit,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Microscope,
  Recycle,
  Users,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../../app/hooks";

import HomeCardGrid from "../HomeCardGrid";
import HomeSectionHeading from "../HomeSectionHeading";

import { programImages } from "../../../data/visuals";

const programIcons = {
  healthcare: HeartPulse,
  education: GraduationCap,
  humanitarian: HandHeart,
  hr: Users,
  environment: Recycle,
  research: Microscope,
  culture: BookOpen,
} as const;

interface ProgramsSectionProps {
  prefix: string;
}

export default function ProgramsSection({
  prefix,
}: ProgramsSectionProps) {
  const { t } = useTranslation(["home", "common"]);

  const programs = useAppSelector(
    (state) => state.programs.data
  ) || [];

  const cards = programs.map((program) => ({
    id: program.id,
    to: `${prefix}/programs/${program.id}`,
    image: programImages[program.id] || "/images/forest.webp",
    Icon:
      programIcons[program.id as keyof typeof programIcons] ||
      BrainCircuit,
    title: t(`home:${program.titleKey}`),
    description: t(`home:${program.descriptionKey}`),
    action: t("common:actions.learn"),
  }));

  return (
    <section
      id="programs"
      className="mx-auto w-[calc(100%-32px)] py-11 sm:w-[calc(100%-48px)] sm:py-16 lg:max-w-[1160px] lg:py-[74px]"
      aria-labelledby="programs-heading"
    >
      <HomeSectionHeading
        id="programs-heading"
        title={t("home:pages.programs")}
        subtitle={t("home:sections.programsIntro")}
      />

      <HomeCardGrid cards={cards} />
    </section>
  );
}
