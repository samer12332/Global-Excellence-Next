import { SkeletonCard } from "@/components/ui/SkeletonCard";

export default function Loading() {
  return (
    <div className="container-lux py-16">
      <div className="mb-8 h-36 animate-pulse rounded-2xl bg-white/10" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}