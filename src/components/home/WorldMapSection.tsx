import { InteractiveWorldMap } from "@/components/map/InteractiveWorldMap";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const WorldMapSection = () => (
  <section id="map" className="container-lux py-14">
    <SectionHeader title="Global Participation Map" subtitle="Hover to preview countries, participating companies, and quick highlights. Click any highlighted country to explore in detail." />
    <InteractiveWorldMap />
  </section>
);