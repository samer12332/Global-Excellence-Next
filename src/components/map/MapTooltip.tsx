"use client";

import { motion, AnimatePresence } from "framer-motion";

type TooltipCompany = { name: string };

export const MapTooltip = ({
  x,
  y,
  name,
  companyCount,
  companies,
  compact = false,
  actionLabel,
  onAction
}: {
  x: number;
  y: number;
  name: string;
  companyCount: number;
  companies: TooltipCompany[];
  compact?: boolean;
  actionLabel?: string;
  onAction?: () => void;
}) => (
  <AnimatePresence>
    <motion.div
      key={name}
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 8 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="absolute z-20 w-56 rounded-xl border border-gold/30 bg-surface/95 p-3 shadow-gold"
      onClick={(event) => event.stopPropagation()}
      style={{ left: x + 8, top: y - 16 }}
    >
      <p className="font-medium">{name}</p>
      <p className="text-xs text-muted">{companyCount} participating companies</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {companies.slice(0, 3).map((company) => (
          <span key={company.name} className="rounded-md bg-white/10 px-2 py-1 text-[11px]">{company.name}</span>
        ))}
      </div>
      {compact ? <p className="mt-2 text-[10px] text-muted">Tap highlighted countries to open details.</p> : null}
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-3 w-full rounded-md border border-gold/40 bg-gold/10 px-2 py-1.5 text-xs font-medium text-gold transition-colors hover:bg-gold/20"
        >
          {actionLabel}
        </button>
      ) : null}
    </motion.div>
  </AnimatePresence>
);
