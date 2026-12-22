"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, ArrowUpRight, Search } from "lucide-react";
import type { DistrictPageData } from "@/lib/districts";

export default function AreasDirectoryClient({ districts }: { districts: DistrictPageData[] }) {
  const [openSlugs, setOpenSlugs] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(districts.map((d, i) => [d.slug, i < 2]))
  );
  const [query, setQuery] = useState("");

  const toggle = (slug: string) => {
    setOpenSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const q = query.trim().toLowerCase();
  const filtered = q
    ? districts.filter(
        (d) =>
          d.districtName.toLowerCase().includes(q) ||
          d.localities.some((l) => l.name.toLowerCase().includes(q)) ||
          d.neighbouringCorridors?.some((c) => c.localities.some((l) => l.toLowerCase().includes(q)))
      )
    : districts;

  return (
    <div>
      {/* Search box */}
      <div className="mb-8 max-w-md">
        <label htmlFor="district-search" className="sr-only">
          Search district or locality
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--color-gray-medium)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="district-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locality or district (e.g., Patancheru, Warangal, Uppal)..."
            className="w-full rounded-lg border border-[var(--color-gray-light)] bg-white pl-10 pr-4 py-2.5 text-sm text-[var(--color-black-soft)] focus:outline-none focus:border-[var(--color-gold)]"
          />
        </div>
      </div>

      {/* Expandable District Accordions */}
      <div className="space-y-4">
        {filtered.map((d) => {
          const isOpen = q ? true : Boolean(openSlugs[d.slug]);
          return (
            <div
              key={d.slug}
              className="rounded-xl border border-[var(--color-gray-light)] bg-white overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 md:p-6 bg-[var(--color-beige)]/40">
                <button
                  type="button"
                  onClick={() => toggle(d.slug)}
                  aria-expanded={isOpen}
                  className="flex items-center gap-3 text-left cursor-pointer group flex-1"
                >
                  <MapPin className="w-5 h-5 text-[var(--color-gold-dark)] shrink-0" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold-dark)] block">
                      {d.clusterName} Cluster
                    </span>
                    <h2 className="text-xl md:text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] group-hover:text-[var(--color-gold-dark)] transition-colors">
                      {d.districtName} District ({d.localities.length} Localities)
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--color-navy)] ml-auto transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <Link
                  href={`/${d.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold-dark)] hover:underline shrink-0"
                >
                  View {d.districtName} Page
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {isOpen && (
                <div className="p-5 md:p-6 border-t border-[var(--color-gray-light)] space-y-5">
                  <p className="text-sm text-[var(--color-gray-medium)] leading-relaxed">{d.intro}</p>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] mb-3">
                      Covered Localities in {d.districtName} District
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {d.localities.map((loc) =>
                        loc.areaSlug ? (
                          <Link
                            key={loc.name}
                            href={`/areas/${loc.areaSlug}`}
                            className="rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-beige)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-navy)] hover:border-[var(--color-gold-dark)] hover:text-[var(--color-gold-dark)] transition-colors"
                          >
                            {loc.name} →
                          </Link>
                        ) : (
                          <span
                            key={loc.name}
                            className="rounded-full border border-[var(--color-gray-light)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-black-soft)]"
                          >
                            {loc.name}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {d.neighbouringCorridors && d.neighbouringCorridors.length > 0 && (
                    <div className="rounded-lg bg-[var(--color-beige)]/60 p-4 space-y-2">
                      {d.neighbouringCorridors.map((c) => (
                        <div key={c.label} className="text-xs text-[var(--color-gray-medium)]">
                          <strong className="text-[var(--color-navy)]">{c.label}:</strong>{" "}
                          {c.localities.join(", ")}{" "}
                          {c.districtSlug && (
                            <Link href={`/${c.districtSlug}`} className="text-[var(--color-gold-dark)] hover:underline font-semibold ml-1">
                              (See {c.districtName} page)
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="text-sm text-[var(--color-gray-medium)] py-8 text-center">
            No matching locality found. Call us directly to confirm project availability in your Telangana location.
          </p>
        )}
      </div>
    </div>
  );
}
