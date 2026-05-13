"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Company } from "@/types";
import { CompanyLogo } from "./CompanyLogo";

export const CompanyCard = ({ company }: { company: Company }) => (
  <Link href={`/company/${company.slug}`}>
    <motion.div whileHover={{ y: -4, scale: 1.01 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      <GlassCard className="h-full transition-all duration-500 hover:shadow-gold">
        <div className="mb-4">
          <CompanyLogo name={company.name} logo={company.logo} size={48} />
        </div>
        <h3 className="text-lg font-semibold">{company.name}</h3>
        <p className="mt-2 text-sm text-muted">{company.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge>{company.country}</Badge>
          <span className="text-xs text-muted">Wins: {company.wins}</span>
          <span className="text-xs text-muted">Last: {company.lastWin}</span>
        </div>
      </GlassCard>
    </motion.div>
  </Link>
);
