import { cn } from "@/lib/utils";

export const GlassPanel = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div
    className={cn(
      "rounded-2xl border border-[rgba(15,23,42,0.08)] bg-[rgba(255,255,255,0.65)] backdrop-blur-xl shadow-[0_20px_60px_rgba(148,163,184,0.25)]",
      className
    )}
  >
    {children}
  </div>
);