import { HeroSection } from "@/components/home/HeroSection";
import { WorldMapSection } from "@/components/home/WorldMapSection";
import { AwardsStatsSection } from "@/components/home/AwardsStatsSection";
import { FeaturedCompanies } from "@/components/home/FeaturedCompanies";

export default function HomePage() {
  return (
    <div className="pb-20">
      <HeroSection />
      <AwardsStatsSection />
      <WorldMapSection />
      <FeaturedCompanies />
    </div>
  );
}
