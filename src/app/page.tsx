import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CaseGrid from "@/components/CaseGrid";
import VideoShowcase from "@/components/VideoShowcase";
import TreatmentJourney from "@/components/TreatmentJourney";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <CaseGrid />
      <VideoShowcase />
      <TreatmentJourney />
      <StatsSection />
      <ServicesSection />
      <Footer />
    </main>
  );
}
