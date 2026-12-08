import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import StatsSection from "@/components/sections/StatsSection";
import TeamSection from "@/components/sections/TeamSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-pixiola-bg-white">
      <HeroSection />
      <IntroSection />
      <StatsSection />
      <PortfolioSection />
      <CapabilitiesSection />
      <TeamSection />
    </main>
  );
}
