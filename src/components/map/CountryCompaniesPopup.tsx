"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MouseEvent } from "react";
import type { RefObject } from "react";
import type { Company, Country } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { CompanyLogo } from "@/components/companies/CompanyLogo";

type Props = {
  country: Country | null;
  companies: Company[];
  position: { x: number; y: number } | null;
  activeCompanySlug: string | null;
  onLogoEnter: (company: Company, event: MouseEvent<HTMLButtonElement>) => void;
  onLogoTap: (company: Company, event: MouseEvent<HTMLButtonElement>) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  isTouch: boolean;
  popupRef?: RefObject<HTMLDivElement>;
};

export const CountryCompaniesPopup = ({
  country,
  companies,
  position,
  activeCompanySlug,
  onLogoEnter,
  onLogoTap,
  onPointerEnter,
  onPointerLeave,
  isTouch,
  popupRef
}: Props) => (
  <AnimatePresence>
    {country && (isTouch || position) ? (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        ref={popupRef}
        className={isTouch ? "fixed z-[9999] w-[320px] max-w-[calc(100vw-32px)] rounded-2xl" : "absolute z-20 w-[min(88vw,320px)]"}
        style={{ left: position!.x, top: position!.y }}
        onMouseEnter={onPointerEnter}
        onMouseLeave={onPointerLeave}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <GlassPanel className="p-4">
          <h3 className="text-sm font-semibold text-slate-900">{country.name}</h3>
          <p className="mb-3 text-xs text-slate-600">{companies.length} companies won in 2026</p>

          <div className="grid grid-cols-4 gap-2">
            {companies.map((company, index) => (
              <motion.button
                type="button"
                key={company.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.3 }}
                whileHover={{ scale: 1.06 }}
                className={`rounded-xl p-1 transition ${activeCompanySlug === company.slug ? "bg-amber-100" : "bg-white/70 hover:bg-amber-50"}`}
                onMouseEnter={(event) => !isTouch && onLogoEnter(company, event)}
                onClick={(event) => onLogoTap(company, event)}
              >
                <CompanyLogo name={company.name} logo={company.logo} size={44} />
              </motion.button>
            ))}
          </div>
        </GlassPanel>
      </motion.div>
    ) : null}
  </AnimatePresence>
);
