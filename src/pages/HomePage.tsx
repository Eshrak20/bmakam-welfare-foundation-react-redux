
import { useParams } from "react-router-dom";

import AboutSection from "../components/home/sections/AboutSection";
import ContactSection from "../components/home/sections/ContactSection";
import GetInvolvedSection from "../components/home/sections/GetInvolvedSection";
import HeroSection from "../components/home/sections/HeroSection";
import ApiHomeSections from "../components/home/sections/ApiHomeSections";
import QuickDonationSection from "../components/home/sections/QuickDonationSection";
import VisionMissionSection from "../components/home/sections/VisionMissionSection";
import TreatmentCasesHomeSection from "../components/home/sections/TreatmentCasesHomeSection";
import BmakamAccessSection from "../components/home/sections/BmakamAccessSection";
import MediaShowcaseSection from "../components/media-showcase/MediaShowcaseSection";

export default function HomePage() {
  const { lang = "en" } = useParams<{ lang: string }>();

  const prefix = `/${lang}`;

  return (
    <main id="home" className="min-h-screen bg-background text-foreground">
      <HeroSection prefix={prefix} />
      <QuickDonationSection prefix={prefix} />
      <MediaShowcaseSection language={lang === "bn" || lang === "ar" ? lang : "en"} prefix={prefix} showHeroBanner={false} />
      <AboutSection />
      {/* <CampaignSection prefix={prefix} /> */}
      <VisionMissionSection />
      <ApiHomeSections
        language={lang === "bn" || lang === "ar" ? lang : "en"}
        prefix={prefix}
      />
      <TreatmentCasesHomeSection
        language={lang === "bn" || lang === "ar" ? lang : "en"}
        prefix={prefix}
      />
      <ContactSection />
      <GetInvolvedSection prefix={prefix} />
      <BmakamAccessSection language={lang === "bn" || lang === "ar" ? lang : "en"} />
    </main>
  );
}
