"use client";

import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import type { Company, Country } from "@/types";
import {
  get2026AwardByCompany,
  get2026WinningCompaniesByCountry,
  getCountryByName,
  getCountriesWith2026Winners
} from "@/lib/data-utils";
import { CountryCompaniesPopup } from "./CountryCompaniesPopup";
import { CompanyDetailsPopover } from "./CompanyDetailsPopover";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type Point = { x: number; y: number };

export const InteractiveWorldMap = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [isTouch, setIsTouch] = useState(false);
  const [activeCountry, setActiveCountry] = useState<Country | null>(null);
  const [countryAnchor, setCountryAnchor] = useState<Point | null>(null);
  const [activeCompany, setActiveCompany] = useState<Company | null>(null);
  const [companyAnchor, setCompanyAnchor] = useState<Point | null>(null);

  const winnerCountries = useMemo(() => getCountriesWith2026Winners(), []);
  const winnerCountrySlugs = useMemo(() => new Set(winnerCountries.map((c) => c.slug)), [winnerCountries]);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouch(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!isTouch) return;

    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (containerRef.current?.contains(target)) return;
      setActiveCountry(null);
      setActiveCompany(null);
    };

    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [isTouch]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveCountry(null);
      setActiveCompany(null);
    }, 200);
  };

  const clampPoint = (x: number, y: number) => {
    const container = containerRef.current;
    if (!container) return { x, y };
    const rect = container.getBoundingClientRect();
    return {
      x: Math.max(12, Math.min(x, rect.width - 332)),
      y: Math.max(12, Math.min(y, rect.height - 230))
    };
  };

  const getRelativePoint = (event: MouseEvent<SVGPathElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return clampPoint(event.clientX - rect.left + 12, event.clientY - rect.top - 8);
  };

  const openCountry = (country: Country, point: Point) => {
    setActiveCountry(country);
    setCountryAnchor(point);
    setActiveCompany(null);
  };

  const winnerCompanies = activeCountry ? get2026WinningCompaniesByCountry(activeCountry.slug) : [];

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-6xl"
      onMouseLeave={() => !isTouch && scheduleClose()}
      onMouseEnter={() => !isTouch && clearCloseTimer()}
    >
      <div className="overflow-hidden rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/80 p-3 shadow-[0_40px_120px_rgba(148,163,184,0.22)] sm:p-6">
        <ComposableMap projectionConfig={{ scale: 150 }} style={{ width: "100%", height: "100%" }}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const name = String(geo.properties.name ?? "");
                const country = getCountryByName(name);
                const has2026Winners = country ? winnerCountrySlugs.has(country.slug) : false;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={(event) => {
                      if (isTouch || !country || !has2026Winners) return;
                      const point = getRelativePoint(event);
                      if (!point) return;
                      clearCloseTimer();
                      openCountry(country, point);
                    }}
                    onMouseMove={(event) => {
                      if (isTouch || !country || !has2026Winners) return;
                      const point = getRelativePoint(event);
                      if (!point) return;
                      setCountryAnchor(point);
                    }}
                    onMouseLeave={() => !isTouch && scheduleClose()}
                    onClick={(event) => {
                      if (!country || !has2026Winners) return;
                      const point = getRelativePoint(event);
                      if (!point) return;
                      clearCloseTimer();
                      openCountry(country, point);
                    }}
                    style={{
                      default: {
                        fill: has2026Winners ? "#F5C542" : "#CBD5E1",
                        stroke: "#94A3B8",
                        strokeWidth: 0.7,
                        outline: "none"
                      },
                      hover: {
                        fill: has2026Winners ? "#D4AF37" : "#B6C2D0",
                        filter: has2026Winners ? "drop-shadow(0 0 10px rgba(212,175,55,.65))" : "none",
                        outline: "none"
                      },
                      pressed: {
                        fill: has2026Winners ? "#D4AF37" : "#B6C2D0",
                        outline: "none"
                      }
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>

      <CountryCompaniesPopup
        country={activeCountry}
        companies={winnerCompanies}
        position={countryAnchor}
        activeCompanySlug={activeCompany?.slug ?? null}
        isTouch={isTouch}
        onPointerEnter={clearCloseTimer}
        onPointerLeave={() => !isTouch && scheduleClose()}
        onLogoEnter={(company, event) => {
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          setActiveCompany(company);
          const point = clampPoint(event.clientX - rect.left + 20, event.clientY - rect.top - 12);
          setCompanyAnchor(point);
        }}
        onLogoTap={(company, event) => {
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          setActiveCompany(company);
          const point = clampPoint(event.clientX - rect.left + 16, event.clientY - rect.top - 14);
          setCompanyAnchor(point);
        }}
      />

      <CompanyDetailsPopover
        company={activeCompany}
        award2026={activeCompany ? get2026AwardByCompany(activeCompany.slug) : null}
        position={companyAnchor}
        onPointerEnter={clearCloseTimer}
        onPointerLeave={() => !isTouch && scheduleClose()}
      />
    </div>
  );
};
