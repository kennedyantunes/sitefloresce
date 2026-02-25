import HeroSection from "@/components/sections/HeroSection";
import {
  TrustBar,
  AudienceSection,
  AboutPreview,
  ServicesPreview,
  ClinicsPreview,
  ProcessSection,
  MediaSection,
} from "@/components/sections/HomeSections";
import { CtaBanner } from "@/components/ui";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <AudienceSection />
      <AboutPreview />
      <ServicesPreview />
      <ClinicsPreview />
      <ProcessSection />
      <MediaSection />
      <CtaBanner />
    </>
  );
}
