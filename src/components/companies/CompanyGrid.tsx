"use client";

import { useMemo, useState } from "react";
import type { Company } from "@/types";
import { CompanyCard } from "./CompanyCard";
import { CompanySearch } from "./CompanySearch";
import { EmptyState } from "@/components/ui/EmptyState";
import { useDebounce } from "@/hooks/useDebounce";

export const CompanyGrid = ({ companies, scoped = false }: { companies: Company[]; scoped?: boolean }) => {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query);

  const filtered = useMemo(() => {
    if (!debounced.trim()) return companies;
    const normalized = debounced.toLowerCase();
    return companies.filter((company) =>
      [company.name, company.country, company.industry].some((field) => field.toLowerCase().includes(normalized))
    );
  }, [companies, debounced]);

  return (
    <div>
      <div className="mb-6 max-w-lg">
        <CompanySearch
          value={query}
          onChange={setQuery}
          placeholder={scoped ? "Search companies in this country" : "Search by company, country, or industry"}
        />
      </div>
      {!filtered.length ? (
        <EmptyState title="No companies found" message="Try a different search term or clear active filters." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((company) => <CompanyCard key={company.id} company={company} />)}
        </div>
      )}
    </div>
  );
};