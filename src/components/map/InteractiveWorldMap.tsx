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
import { Portal } from "@/components/ui/Portal";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type Point = { x: number; y: number };

export const InteractiveWorldMap = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const countryPopupRef = useRef<HTMLDivElement | null>(null);
  const companyPopupRef = useRef<HTMLDivElement | null>(null);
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
      if (!activeCountry && !activeCompany) return;
      const target = event.target as Node;
      if (countryPopupRef.current?.contains(target)) return;
      if (companyPopupRef.current?.contains(target)) return;
      setActiveCountry(null);
      setActiveCompany(null);
    };

    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [isTouch, activeCountry, activeCompany]);

  useEffect(() => {
    const centerScrollableMap = () => {
      if (window.innerWidth >= 1024) return;
      const viewport = mobileViewportRef.current;
      if (!viewport) return;
      const left = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
      const top = Math.max(0, (viewport.scrollHeight - viewport.clientHeight) / 2);
      viewport.scrollLeft = left;
      viewport.scrollTop = top;
    };

    const t = window.setTimeout(centerScrollableMap, 60);
    window.addEventListener("resize", centerScrollableMap);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", centerScrollableMap);
    };
  }, []);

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

  const clampPoint = (x: number, y: number, popupWidth = 332, popupHeight = 230) => {
    const container = containerRef.current;
    if (!container) return { x, y };
    const rect = container.getBoundingClientRect();
    const maxWidth = isTouch ? window.innerWidth - rect.left - 16 : rect.width;
    const maxHeight = isTouch ? window.innerHeight - rect.top - 16 : rect.height;
    return {
      x: Math.max(12, Math.min(x, maxWidth - popupWidth)),
      y: Math.max(12, Math.min(y, maxHeight - popupHeight))
    };
  };

  const clampViewportPoint = (x: number, y: number, popupWidth = 332, popupHeight = 230) => {
    const margin = 16;
    return {
      x: Math.max(margin, Math.min(x, window.innerWidth - popupWidth - margin)),
      y: Math.max(margin, Math.min(y, window.innerHeight - popupHeight - margin))
    };
  };

  const getRelativePoint = (event: MouseEvent<SVGPathElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return clampPoint(event.clientX - rect.left + 12, event.clientY - rect.top - 8, 332, 240);
  };

  const getViewportPoint = (event: MouseEvent<SVGPathElement>) =>
    clampViewportPoint(event.clientX + 12, event.clientY - 8, 332, 260);

  const openCountry = (country: Country, point: Point) => {
    setActiveCountry(country);
    setCountryAnchor(point);
    setActiveCompany(null);
  };

  const winnerCompanies = activeCountry ? get2026WinningCompaniesByCountry(activeCountry.slug) : [];

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-full overflow-hidden lg:w-full lg:max-w-6xl"
      onMouseLeave={() => !isTouch && scheduleClose()}
      onMouseEnter={() => !isTouch && clearCloseTimer()}
    >
      <div className="mb-2 px-4 text-center text-xs text-slate-600 lg:hidden">Drag to explore map</div>

      <div className="rounded-3xl border border-[rgba(15,23,42,0.08)] bg-white/80 p-1.5 shadow-[0_40px_120px_rgba(148,163,184,0.22)] sm:p-3 lg:overflow-hidden lg:p-6">
        <div
          ref={mobileViewportRef}
          className="relative h-[70vh] w-screen max-w-[100vw] overflow-auto overscroll-contain touch-pan-x touch-pan-y lg:h-auto lg:w-full lg:max-w-none lg:overflow-visible"
        >
          <div className="relative w-[170vw] min-w-[900px] md:w-[140vw] md:min-w-[1000px] lg:w-full lg:min-w-0">
              <ComposableMap
                className="block h-auto w-full"
                projectionConfig={{ scale: 150 }}
                style={{ width: "100%", height: "auto" }}
              >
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
                        const point = isTouch ? getViewportPoint(event) : getRelativePoint(event);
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
        </div>
      </div>

      {isTouch ? (
        <Portal>
          <CountryCompaniesPopup
            country={activeCountry}
            companies={winnerCompanies}
            position={countryAnchor}
            activeCompanySlug={activeCompany?.slug ?? null}
            isTouch
            onPointerEnter={clearCloseTimer}
            onPointerLeave={() => void 0}
            onLogoEnter={(company, event) => {
              setActiveCompany(company);
              const point = clampViewportPoint(event.clientX + 16, event.clientY - 14, 440, 430);
              setCompanyAnchor(point);
            }}
            onLogoTap={(company, event) => {
              setActiveCompany(company);
              const point = clampViewportPoint(event.clientX + 16, event.clientY - 14, 440, 430);
              setCompanyAnchor(point);
            }}
            popupRef={countryPopupRef}
          />

          <CompanyDetailsPopover
            company={activeCompany}
            award2026={activeCompany ? get2026AwardByCompany(activeCompany.slug) : null}
            position={companyAnchor}
            onPointerEnter={clearCloseTimer}
            onPointerLeave={() => void 0}
            isTouch
            popupRef={companyPopupRef}
          />
        </Portal>
      ) : (
        <>
          <CountryCompaniesPopup
            country={activeCountry}
            companies={winnerCompanies}
            position={countryAnchor}
            activeCompanySlug={activeCompany?.slug ?? null}
            isTouch={false}
            onPointerEnter={clearCloseTimer}
            onPointerLeave={scheduleClose}
            onLogoEnter={(company, event) => {
              const rect = containerRef.current?.getBoundingClientRect();
              if (!rect) return;
              setActiveCompany(company);
              const point = clampPoint(event.clientX - rect.left + 20, event.clientY - rect.top - 12, 440, 420);
              setCompanyAnchor(point);
            }}
            onLogoTap={(company, event) => {
              const rect = containerRef.current?.getBoundingClientRect();
              if (!rect) return;
              setActiveCompany(company);
              const point = clampPoint(event.clientX - rect.left + 16, event.clientY - rect.top - 14, 440, 420);
              setCompanyAnchor(point);
            }}
            popupRef={countryPopupRef}
          />

          <CompanyDetailsPopover
            company={activeCompany}
            award2026={activeCompany ? get2026AwardByCompany(activeCompany.slug) : null}
            position={companyAnchor}
            onPointerEnter={clearCloseTimer}
            onPointerLeave={scheduleClose}
            isTouch={false}
            popupRef={companyPopupRef}
          />
        </>
      )}
    </div>
  );
};
