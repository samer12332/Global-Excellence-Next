import { awards } from "@/data/awards";
import { companies } from "@/data/companies";
import { countries } from "@/data/countries";
import type { Award, Company, Country } from "@/types";

export const getCountries = (): Country[] => countries;

export const getCompanies = (): Company[] => companies;

export const getAwards = (): Award[] => awards;

export const getCountryBySlug = (slug: string): Country | undefined =>
  countries.find((country) => country.slug === slug);

export const getCompanyBySlug = (slug: string): Company | undefined =>
  companies.find((company) => company.slug === slug);

export const getCompaniesByCountrySlug = (countrySlug: string): Company[] =>
  companies.filter((company) => company.countrySlug === countrySlug);

export const getAwardsByCompanySlug = (companySlug: string): Award[] =>
  awards
    .filter((award) => award.companySlug === companySlug)
    .sort((a, b) => b.year - a.year);

export const getCountryStats = (countrySlug: string) => {
  const countryCompanies = getCompaniesByCountrySlug(countrySlug);
  const countryAwards = awards.filter((award) =>
    countryCompanies.some((company) => company.slug === award.companySlug)
  );
  const lastWinningYear = countryAwards.length
    ? Math.max(...countryAwards.map((award) => award.year))
    : null;

  return {
    totalCompanies: countryCompanies.length,
    totalAwards: countryAwards.length,
    lastWinningYear
  };
};

export const searchCompanies = (query: string, items: Company[]): Company[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((company) =>
    [company.name, company.country, company.industry].some((field) =>
      field.toLowerCase().includes(normalized)
    )
  );
};
