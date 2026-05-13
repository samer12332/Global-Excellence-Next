"use client";

import { motion } from "framer-motion";
import { InteractiveWorldMap } from "@/components/map/InteractiveWorldMap";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const WorldMapSection = () => (
  <motion.section
    id="map"
    className="container-lux py-14"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <SectionHeader title="Global Participation Map" subtitle="Hover to preview countries, participating companies, and quick highlights. Click any highlighted country to explore in detail." />
    <InteractiveWorldMap />
  </motion.section>
);
