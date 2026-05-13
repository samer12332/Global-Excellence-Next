"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { countries } from "@/data/countries";
import { companies } from "@/data/companies";
import { MapTooltip } from "./MapTooltip";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type HoverData = { x: number; y: number; country: string } | null;

export const InteractiveWorldMap = () => {
  const router = useRouter();
  const [hovered, setHovered] = useState<HoverData>(null);

  const countryByName = useMemo(() => {
    const map = new Map<string, (typeof countries)[number]>();
    countries.forEach((country) => map.set(country.name.toLowerCase(), country));
    return map;
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/60 p-3 sm:p-4">
      <ComposableMap projectionConfig={{ scale: 145 }} style={{ width: "100%", height: "100%" }}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const geoName = String(geo.properties.name ?? "");
              const match = countryByName.get(geoName.toLowerCase());
              const active = Boolean(match);

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={(event) => {
                    if (!match) return;
                    setHovered({ x: event.clientX, y: event.clientY, country: match.slug });
                  }}
                  onMouseMove={(event) => {
                    if (!match) return;
                    setHovered({ x: event.clientX, y: event.clientY, country: match.slug });
                  }}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => match && router.push(`/country/${match.slug}`)}
                  style={{
                    default: {
                      fill: active ? "#F5C542" : "#1E293B",
                      opacity: active ? 0.85 : 0.6,
                      stroke: "#0B1020",
                      strokeWidth: 0.5,
                      outline: "none"
                    },
                    hover: {
                      fill: active ? "#F59E0B" : "#334155",
                      filter: active ? "drop-shadow(0 0 8px rgba(245,197,66,.7))" : "none",
                      outline: "none"
                    },
                    pressed: { fill: "#F59E0B", outline: "none" }
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
      {hovered && (() => {
        const country = countries.find((c) => c.slug === hovered.country);
        if (!country) return null;
        const localCompanies = companies.filter((company) => company.countrySlug === country.slug);
        return <MapTooltip x={hovered.x} y={hovered.y} name={country.name} companyCount={localCompanies.length} companies={localCompanies} />;
      })()}
    </div>
  );
};