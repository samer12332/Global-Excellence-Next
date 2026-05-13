import { notFound } from "next/navigation";
import { CompanyGrid } from "@/components/companies/CompanyGrid";
import { getCompaniesByCountrySlug, getCountryBySlug, getCountryStats } from "@/lib/data-utils";

type Props = { params: Promise<{ slug: string }> };

export default async function CountryPage({ params }: Props) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return notFound();

  const companies = getCompaniesByCountrySlug(slug);
  const stats = getCountryStats(slug);

  return (
    <section className="container-lux py-16">
      <div className="glass mb-10 rounded-2xl p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-gold">Country Profile</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{country.flag} {country.name}</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat title="Participating Companies" value={stats.totalCompanies.toString()} />
          <Stat title="Total Awards Won" value={stats.totalAwards.toString()} />
          <Stat title="Last Winning Year" value={stats.lastWinningYear?.toString() ?? "N/A"} />
        </div>
      </div>

      <CompanyGrid companies={companies} scoped />
    </section>
  );
}

const Stat = ({ title, value }: { title: string; value: string }) => (
  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
    <p className="text-sm text-muted">{title}</p>
    <p className="mt-1 text-2xl font-semibold text-gold">{value}</p>
  </div>
);