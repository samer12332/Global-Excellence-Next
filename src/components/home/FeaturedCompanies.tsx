"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CompanyGrid } from "@/components/companies/CompanyGrid";
import { CountryFilter } from "@/components/companies/CountryFilter";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { companies } from "@/data/companies";
import { countries } from "@/data/countries";

export const FeaturedCompanies = () => {
  const [countryFilter, setCountryFilter] = useState("all");

  const filtered = useMemo(() => {
    if (countryFilter === "all") return companies;
    return companies.filter((company) => company.countrySlug === countryFilter);
  }, [countryFilter]);

  return (
    <motion.section
      id="winners"
      className="container-lux py-14"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <SectionHeader title="Featured Winners" subtitle="Search and filter international winners by country, industry, or company name." />
      <div className="mb-5">
        <CountryFilter value={countryFilter} onChange={setCountryFilter} countries={countries} />
      </div>
      <CompanyGrid companies={filtered} />
    </motion.section>
  );
};
