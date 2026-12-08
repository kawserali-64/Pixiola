import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import CreativeGallerySection from "@/components/sections/CreativeGallerySection";
import FooterSection from "@/components/sections/FooterSection";
import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ProjectInquirySection from "@/components/sections/ProjectInquirySection";
import StatsSection from "@/components/sections/StatsSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <main id="top" className="min-h-screen bg-pixiola-bg-white">
        <HeroSection />
        <IntroSection />
        <StatsSection />
        <PortfolioSection />
        <CapabilitiesSection />
        <TeamSection />
        <TestimonialsSection />
        <CreativeGallerySection />
        <ProjectInquirySection />
      </main>
      <FooterSection />
    </>
  );
}
