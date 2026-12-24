
import { useTranslation } from "react-i18next";

const missionItems = [
  "mission1",
  "mission2",
  "mission3",
  "mission4",
  "mission5",
  "mission6",
  "mission7",
] as const;

export default function VisionMissionSection() {
  const { t } = useTranslation("home");

  const visionText = String(t("visionText"));

  const visionPoints =
    visionText.match(/[^।.]+[।.]/g)?.map((point) => point.trim()) ||
    [visionText];

  return (
    <section className="home-container home-purpose">
      {/* Vision */}
      <article>
        <p className="home-kicker">OUR VISION</p>

        <h2>{t("visionTitle")}</h2>

        <ol className="home-purpose__list">
          {visionPoints.map((point, index) => (
            <li key={`${point}-${index}`}>
              <span className="home-purpose__number">
                {index + 1}
              </span>

              <span>{point}</span>
            </li>
          ))}
        </ol>
      </article>

      {/* Mission */}
      <article>
        <p className="home-kicker">OUR MISSION</p>

        <h2>{t("missionTitle")}</h2>

        <p className="home-purpose__lead">
          {t("missionLead")}
        </p>

        <ol className="home-purpose__list">
          {missionItems.map((item, index) => (
            <li key={item}>
              <span className="home-purpose__number">
                {index + 1}
              </span>

              <span>{t(item)}</span>
            </li>
          ))}
        </ol>
      </article>
    </section>
  );
}
