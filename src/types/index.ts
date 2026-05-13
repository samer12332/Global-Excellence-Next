export type Country = {
  id: string;
  name: string;
  slug: string;
  code: string;
  flag: string;
  coordinates: [number, number];
  companyCount: number;
};

export type Company = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  images: string[];
  description: string;
  about: string;
  wins: number;
  lastWin: number;
  country: string;
  countrySlug: string;
  industry: string;
};

export type Award = {
  id: string;
  companySlug: string;
  title: string;
  category: string;
  year: number;
  description: string;
};