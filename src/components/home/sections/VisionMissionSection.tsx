
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchAboutUsThunk } from "../../../features/aboutSpeeches/aboutSpeechesSlice";
import type { Locale } from "../../../services/api/aboutSpeechesApi";
import RichText from "../../rich-text/RichText";

export default function VisionMissionSection() {
  const { lang = "en" } = useParams<{ lang: string }>();
  const language: Locale = lang === "bn" || lang === "ar" ? lang : "en";
  const dispatch = useAppDispatch();
  const about = useAppSelector((state) => state.aboutSpeeches.about);
  const content = about.language === language ? about.data : null;

  useEffect(() => {
    dispatch(fetchAboutUsThunk(language));
  }, [dispatch, language]);

  if (
    !content
    || (
      content.vision.title === null
      && content.vision.description === null
      && content.mission.title === null
      && content.mission.description === null
    )
  ) return null;

  return (
    <section className="home-container home-purpose" lang={language}>
      {(content.vision.title !== null || content.vision.description !== null) && (
        <article>
          {content.vision.title !== null && (
            <RichText content={content.vision.title} className="home-kicker [&_p]:m-0" />
          )}
          {content.vision.description !== null && (
            <RichText
              content={content.vision.description}
              className="text-lg leading-8 text-muted-foreground [&_p]:m-0"
            />
          )}
        </article>
      )}
      {(content.mission.title !== null || content.mission.description !== null) && (
        <article>
          {content.mission.title !== null && (
            <RichText content={content.mission.title} className="home-kicker [&_p]:m-0" />
          )}
          {content.mission.description !== null && (
            <RichText
              content={content.mission.description}
              className="text-lg leading-8 text-muted-foreground [&_p]:m-0"
            />
          )}
        </article>
      )}
    </section>
  );
}
