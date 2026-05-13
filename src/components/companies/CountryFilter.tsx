"use client";

import type { Country } from "@/types";

export const CountryFilter = ({ value, countries, onChange }: { value: string; countries: Country[]; onChange: (value: string) => void }) => (
  <select
    className="glass w-full rounded-xl px-3 py-2 text-sm outline-none sm:w-64"
    value={value}
    onChange={(event) => onChange(event.target.value)}
  >
    <option value="all">All Countries</option>
    {countries.map((country) => (
      <option key={country.id} value={country.slug}>{country.name}</option>
    ))}
  </select>
);