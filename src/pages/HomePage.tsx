
import { useParams } from "react-router-dom";

import AboutSection from "../components/home/sections/AboutSection";
import CampaignSection from "../components/home/sections/CampaignSection";
import ContactSection from "../components/home/sections/ContactSection";
import DonationSupportSection from "../components/home/sections/DonationSupportSection";
import GetInvolvedSection from "../components/home/sections/GetInvolvedSection";
import HeroSection from "../components/home/sections/HeroSection";
import InitiativesSection from "../components/home/sections/InitiativesSection";
import ProgramsSection from "../components/home/sections/ProgramsSection";
import QuickDonationSection from "../components/home/sections/QuickDonationSection";
import VisionMissionSection from "../components/home/sections/VisionMissionSection";

export default function HomePage() {
  const { lang = "en" } = useParams<{ lang: string }>();

  const prefix = `/${lang}`;

  return (
    <main className="foundation-home">
      <HeroSection prefix={prefix} />
      <QuickDonationSection prefix={prefix} />
      <CampaignSection prefix={prefix} />
      <ProgramsSection prefix={prefix} />
      <InitiativesSection prefix={prefix} />
      <AboutSection />
      <VisionMissionSection />
      <ContactSection />
      <GetInvolvedSection prefix={prefix} />
      <DonationSupportSection />
    </main>
  );
}
