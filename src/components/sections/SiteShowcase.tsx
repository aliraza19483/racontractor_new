"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, X, ZoomIn } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { siteShowcases } from "@/lib/siteShowcase";

export default function SiteShowcase() {
  const [activeId, setActiveId] = useState(siteShowcases[0].id);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);

  const activeSite = siteShowcases.find((s) => s.id === activeId) ?? siteShowcases[0];

  return (
    <section className="section section-beige scroll-mt-28" id="site-gallery">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Site-Wise Proof"
          title="Photos From Our Completed Sites"
          description="Select any apartment or commercial site below to inspect real photos from that exact project."
        />

        {/* Site Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {siteShowcases.map((site) => (
            <button
              key={site.id}
              type="button"
              onClick={() => setActiveId(site.id)}
              className={`px-4 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer ${
                activeId === site.id
                  ? "bg-[var(--color-navy)] text-white shadow-md"
                  : "bg-white text-[var(--color-navy)] border border-[var(--color-gray-light)] hover:border-[var(--color-gold)]"
              }`}
            >
              {site.shortName}
            </button>
          ))}
        </div>

        {/* Active Site Header */}
        <div className="max-w-5xl mx-auto mb-6 rounded-2xl bg-white p-5 md:p-6 border border-[var(--color-gray-light)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-gold-dark)] uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                {activeSite.location}
              </span>
              <span className="text-xs text-[var(--color-gray-medium)]">•</span>
              <span className="text-xs font-medium text-[var(--color-navy)]">{activeSite.category}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)]">
              {activeSite.name}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-gray-medium)] font-[family-name:var(--font-dm-sans)]">
              {activeSite.workSummary}
            </p>
          </div>
          <span className="shrink-0 self-start md:self-center rounded-full bg-[var(--color-beige)] px-4 py-1.5 text-xs font-semibold text-[var(--color-navy)]">
            {activeSite.images.length} Site Photos
          </span>
        </div>

        {/* Site Photo Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {activeSite.images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() =>
                setLightboxSrc({
                  src,
                  caption: `${activeSite.name} — Photo ${idx + 1} of ${activeSite.images.length}`,
                })
              }
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-white border border-[var(--color-gray-light)] cursor-pointer text-left"
            >
              <Image
                src={src}
                alt={`${activeSite.name} interior and false ceiling photo ${idx + 1}`}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close photo preview"
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative mx-auto h-[78vh] w-full">
              <Image
                src={lightboxSrc.src}
                alt={lightboxSrc.caption}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-white">{lightboxSrc.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
