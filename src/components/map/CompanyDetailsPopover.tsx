"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { RefObject } from "react";
import type { Award, Company } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { CompanyLogo } from "@/components/companies/CompanyLogo";
import { CompanyImageRotator } from "./CompanyImageRotator";

type Props = {
  company: Company | null;
  award2026: Award | null;
  position: { x: number; y: number } | null;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  isTouch?: boolean;
  popupRef?: RefObject<HTMLDivElement>;
};

export const CompanyDetailsPopover = ({ company, award2026, position, onPointerEnter, onPointerLeave, isTouch = false, popupRef }: Props) => (
  <AnimatePresence>
    {company && (isTouch || position) ? (
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        ref={popupRef}
        className={isTouch ? "fixed z-[9999] w-[320px] max-w-[calc(100vw-32px)] rounded-2xl" : "absolute z-30 w-[min(92vw,440px)]"}
        style={{ left: position!.x, top: position!.y }}
        onPointerDown={(event) => event.stopPropagation()}
        onMouseEnter={onPointerEnter}
        onMouseLeave={onPointerLeave}
        onClick={(event) => event.stopPropagation()}
      >
        <GlassPanel className="p-4 sm:p-5">
          <div className="mb-3 flex items-start gap-3">
            <CompanyLogo name={company.name} logo={company.logo} size={56} />
            <div>
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{company.name}</h3>
              <p className="text-xs text-slate-600">{company.country} • {company.industry}</p>
              <p className="mt-1 text-xs text-slate-600">Wins: {company.wins} • Last win: {company.lastWin}</p>
            </div>
          </div>

          <p className="mb-3 text-sm text-slate-700">{company.description}</p>

          {award2026 ? (
            <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              <p className="font-semibold">2026 Award: {award2026.title}</p>
              <p>{award2026.category}</p>
            </div>
          ) : null}

          <CompanyImageRotator images={company.images} alt={company.name} />
        </GlassPanel>
      </motion.div>
    ) : null}
  </AnimatePresence>
);