import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import StatsSection from "@/components/sections/StatsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-pixiola-bg-white">
      <HeroSection />
      <IntroSection />
      <StatsSection />
    </main>
  );
}
