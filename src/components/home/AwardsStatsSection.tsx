"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/awards/AnimatedCounter";
import { companies } from "@/data/companies";
import { countries } from "@/data/countries";
import { awards } from "@/data/awards";

export const AwardsStatsSection = () => (
  <motion.section
    className="container-lux py-8"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, ease: "easeOut" }}
  >
    <div className="grid gap-4 sm:grid-cols-3">
      <Stat label="Participating Countries" value={countries.length} />
      <Stat label="Featured Companies" value={companies.length} />
      <Stat label="Awards Recorded" value={awards.length} />
    </div>
  </motion.section>
);

const Stat = ({ label, value }: { label: string; value: number }) => (
  <div className="glass rounded-2xl p-5">
    <p className="text-sm text-muted">{label}</p>
    <p className="mt-2 text-3xl font-semibold text-gold"><AnimatedCounter value={value} /></p>
  </div>
);
