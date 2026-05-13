import { awards } from "@/data/awards";
import { companies } from "@/data/companies";
import { countries } from "@/data/countries";
import type { Award, Company, Country } from "@/types";

export const getCountries = (): Country[] => countries;
export const getCompanies = (): Company[] => companies;
export const getAwards = (): Award[] => awards;

export const getCompaniesByCountry = (countrySlug: string): Company[] =>
  companies.filter((company) => company.countrySlug === countrySlug);

export const getAwardsByCompany = (companySlug: string): Award[] =>
  awards.filter((award) => award.companySlug === companySlug).sort((a, b) => b.year - a.year);

export const get2026AwardByCompany = (companySlug: string): Award | null =>
  awards.find((award) => award.companySlug === companySlug && award.year === 2026) ?? null;

export const get2026WinningCompaniesByCountry = (countrySlug: string): Company[] =>
  getCompaniesByCountry(countrySlug).filter((company) => get2026AwardByCompany(company.slug));

export const getCountriesWith2026Winners = (): Country[] =>
  countries.filter((country) => get2026WinningCompaniesByCountry(country.slug).length > 0);

export const getTotal2026Awards = (): number =>
  awards.filter((award) => award.year === 2026).length;

export const getTotal2026WinningCompanies = (): number =>
  companies.filter((company) => get2026AwardByCompany(company.slug)).length;

export const getCountryByName = (name: string): Country | undefined =>
  countries.find((country) => country.name.toLowerCase() === name.toLowerCase());

// Backward-compatible helpers for existing route files.
export const getCountryBySlug = (slug: string): Country | undefined =>
  countries.find((country) => country.slug === slug);

export const getCompanyBySlug = (slug: string): Company | undefined =>
  companies.find((company) => company.slug === slug);

export const getCompaniesByCountrySlug = (countrySlug: string): Company[] =>
  getCompaniesByCountry(countrySlug);

export const getAwardsByCompanySlug = (companySlug: string): Award[] =>
  getAwardsByCompany(companySlug);

export const getCountryStats = (countrySlug: string) => {
  const list = getCompaniesByCountry(countrySlug);
  const countryAwards = awards.filter((award) => list.some((company) => company.slug === award.companySlug));
  const lastWinningYear = countryAwards.length ? Math.max(...countryAwards.map((award) => award.year)) : null;
  return { totalCompanies: list.length, totalAwards: countryAwards.length, lastWinningYear };
};
