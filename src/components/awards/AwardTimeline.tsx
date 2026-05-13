import type { Award } from "@/types";
import { EmptyState } from "@/components/ui/EmptyState";

export const AwardTimeline = ({ awards }: { awards: Award[] }) => {
  if (!awards.length) {
    return <div className="mt-10"><EmptyState title="No awards yet" message="This company has no recorded awards in the current dataset." /></div>;
  }

  return (
    <section className="mt-10">
      <h2 className="mb-6 text-2xl font-semibold">Award Timeline</h2>
      <div className="space-y-4">
        {awards.map((award) => (
          <div key={award.id} className="glass rounded-xl p-5">
            <div className="mb-1 flex items-center justify-between gap-2">
              <h3 className="font-medium">{award.title}</h3>
              <span className="text-sm text-gold">{award.year}</span>
            </div>
            <p className="text-sm text-amber">{award.category}</p>
            <p className="mt-2 text-sm text-muted">{award.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};