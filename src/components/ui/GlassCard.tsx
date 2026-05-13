import { cn } from "@/lib/utils";

export const GlassCard = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("glass rounded-2xl p-5 shadow-glow", className)}>{children}</div>
);