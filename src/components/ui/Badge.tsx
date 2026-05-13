import { cn } from "@/lib/utils";

export const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs text-gold", className)}>{children}</span>
);