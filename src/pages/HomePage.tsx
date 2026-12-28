
import { useParams } from "react-router-dom";

import AboutSection from "../components/home/sections/AboutSection";
import ContactSection from "../components/home/sections/ContactSection";
import DonationSupportSection from "../components/home/sections/DonationSupportSection";
import GetInvolvedSection from "../components/home/sections/GetInvolvedSection";
import HeroSection from "../components/home/sections/HeroSection";
import InitiativesSection from "../components/home/sections/InitiativesSection";
import ProgramsSection from "../components/home/sections/ProgramsSection";
import QuickDonationSection from "../components/home/sections/QuickDonationSection";
import VisionMissionSection from "../components/home/sections/VisionMissionSection";
import MediaShowcaseSection from "../components/media-showcase/MediaShowcaseSection";

export default function HomePage() {
  const { lang = "en" } = useParams<{ lang: string }>();

  const prefix = `/${lang}`;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection prefix={prefix} />
      <QuickDonationSection prefix={prefix} />
      <MediaShowcaseSection language={lang === "bn" || lang === "ar" ? lang : "en"} prefix={prefix} showHeroBanner={false} />
      <AboutSection />
      {/* <CampaignSection prefix={prefix} /> */}
      <VisionMissionSection />
      <ProgramsSection prefix={prefix} />
      <InitiativesSection prefix={prefix} />
      <DonationSupportSection />
      <InitiativesSection prefix={prefix} />
      <ContactSection />
      <GetInvolvedSection prefix={prefix} />
    </main>
  );
}
