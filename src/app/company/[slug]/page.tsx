import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, Trophy } from "lucide-react";
import { getAwardsByCompanySlug, getCompanyBySlug } from "@/lib/data-utils";
import { AwardTimeline } from "@/components/awards/AwardTimeline";
import { Badge } from "@/components/ui/Badge";
import { CompanyLogo } from "@/components/companies/CompanyLogo";

type Props = { params: Promise<{ slug: string }> };

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return notFound();

  const companyAwards = getAwardsByCompanySlug(slug);

  return (
    <section className="container-lux py-16">
      <Link href={`/country/${company.countrySlug}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold">
        <ArrowLeft className="h-4 w-4" /> Back to {company.country}
      </Link>

      <div className="glass mt-6 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <CompanyLogo name={company.name} logo={company.logo} size={80} />
          <div>
            <h1 className="text-3xl font-semibold sm:text-4xl">{company.name}</h1>
            <div className="mt-2"><Badge>{company.country}</Badge></div>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-muted">{company.about}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4"><Building2 className="mb-1 h-4 w-4 text-gold" /><p className="text-sm text-muted">Industry</p><p className="font-medium">{company.industry}</p></div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4"><Trophy className="mb-1 h-4 w-4 text-gold" /><p className="text-sm text-muted">Number of Wins</p><p className="font-medium">{company.wins}</p></div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4"><p className="text-sm text-muted">Last Winning Year</p><p className="font-medium">{company.lastWin}</p></div>
        </div>
      </div>

      <AwardTimeline awards={companyAwards} />
    </section>
  );
}