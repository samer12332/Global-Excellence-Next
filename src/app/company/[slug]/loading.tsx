import { SkeletonCard } from "@/components/ui/SkeletonCard";

export default function Loading() {
  return (
    <div className="container-lux py-16">
      <div className="mb-8 h-44 animate-pulse rounded-2xl bg-white/10" />
      <SkeletonCard />
    </div>
  );
}