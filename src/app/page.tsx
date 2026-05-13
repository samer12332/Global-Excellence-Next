import { InteractiveWorldMap } from "@/components/map/InteractiveWorldMap";
import { getTotal2026Awards, getTotal2026WinningCompanies, getCountriesWith2026Winners } from "@/lib/data-utils";

export default function HomePage() {
  const countriesCount = getCountriesWith2026Winners().length;
  const awardsCount = getTotal2026Awards();
  const companiesCount = getTotal2026WinningCompanies();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(circle_at_80%_30%,rgba(212,175,55,.16),transparent_34%)]" />

      <section className="container-lux flex min-h-[calc(100vh-56px)] flex-col justify-center py-8 sm:py-12">
        <div className="mb-8 text-center sm:mb-10">
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-4xl">Global Prestige Awards 2026</h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm text-slate-600 sm:text-base">
            Explore award-winning companies around the world through an interactive map experience.
          </p>
        </div>

        <InteractiveWorldMap />

        <div className="mx-auto mt-6 grid w-full max-w-4xl grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3">
          <Stat label="Countries with 2026 winners" value={countriesCount} />
          <Stat label="Winning companies in 2026" value={companiesCount} />
          <Stat label="Total 2026 awards" value={awardsCount} />
        </div>
      </section>
    </div>
  );
}

const Stat = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-xl border border-[rgba(15,23,42,0.08)] bg-[rgba(255,255,255,0.75)] px-4 py-3 text-center shadow-[0_12px_40px_rgba(148,163,184,0.15)]">
    <p className="text-xs text-slate-600">{label}</p>
    <p className="mt-1 text-xl font-semibold text-[#D4AF37]">{value}</p>
  </div>
);