"use client";

import { Search } from "lucide-react";

export const CompanySearch = ({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder?: string }) => (
  <label className="glass flex items-center gap-2 rounded-xl px-3 py-2">
    <Search className="h-4 w-4 text-muted" />
    <input
      className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder ?? "Search companies"}
    />
  </label>
);