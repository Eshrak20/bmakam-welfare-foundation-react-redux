
import {
    Building2,
    ChartNoAxesCombined,
    HeartPulse,
    Lightbulb,
    PackageOpen,
    Sprout,
    Users,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../../app/hooks";

import HomeCardGrid from "../HomeCardGrid";
import HomeSectionHeading from "../HomeSectionHeading";

import { initiativeImages } from "../../../data/visuals";

const initiativeIcons = {
  treatment: HeartPulse,
  hospital: Building2,
  "hr-institute": Users,
  "medical-city": ChartNoAxesCombined,
  resort: Sprout,
  enterprise: Lightbulb,
} as const;

interface InitiativesSectionProps {
  prefix: string;
}

export default function InitiativesSection({
  prefix,
}: InitiativesSectionProps) {
  const { t } = useTranslation(["home", "common"]);

  const initiatives = useAppSelector(
    (state) => state.initiatives.data
  ) || [];

  const cards = initiatives.map((initiative) => ({
    id: initiative.id,
    to: `${prefix}/initiatives/${initiative.id}`,
    image: initiativeImages[initiative.id] || "/images/forest.webp",
    Icon:
      initiativeIcons[
        initiative.id as keyof typeof initiativeIcons
      ] || PackageOpen,
    title: t(`home:${initiative.titleKey}`),
    description: t(`home:${initiative.descriptionKey}`),
    action: t("common:actions.learn"),
  }));

  return (
    <section
      id="initiatives"
      className="bg-muted py-11 sm:py-16 lg:py-[74px]"
      aria-labelledby="initiatives-heading"
    >
      <div className="mx-auto w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:max-w-[1160px]">
        <HomeSectionHeading
          id="initiatives-heading"
          title={t("home:pages.initiatives")}
          subtitle={t("home:sections.initiativesIntro")}
        />

        <HomeCardGrid cards={cards} />
      </div>
    </section>
  );
}
