"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

export interface SiteGroup {
  folder: string;
  title: string;
  subtitle: string;
  images: { name: string; src: string }[];
}

export default function DemoProjectsClient({ groups }: { groups: SiteGroup[] }) {
  const [selectedFolder, setSelectedFolder] = useState<string>("all");
  const [lightbox, setLightbox] = useState<{ src: string; title: string; name: string } | null>(null);

  const totalCount = groups.reduce((acc, g) => acc + g.images.length, 0);
  const visibleGroups =
    selectedFolder === "all" ? groups : groups.filter((g) => g.folder === selectedFolder);

  return (
    <div className="min-h-screen bg-[var(--color-white)] pt-28 pb-20">
      <div className="container-luxury">
        <div className="mb-8 border-b border-[var(--color-gray-light)] pb-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold-dark)] mb-2">
            Internal Demo Preview ({totalCount} Selected Photos)
          </span>
          <h1 className="text-3xl md:text-4xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)]">
            Site-Wise Project Photos Demo
          </h1>
          <p className="mt-2 text-sm text-[var(--color-gray-medium)]">
            Filtered showcase-ready photos across {groups.length} sites. Click any photo to inspect full size.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedFolder("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedFolder === "all"
                  ? "bg-[var(--color-navy)] text-white"
                  : "bg-[var(--color-beige)] text-[var(--color-navy)] hover:bg-[var(--color-beige-dark)]"
              }`}
            >
              All Sites ({totalCount})
            </button>
            {groups.map((g) => (
              <button
                key={g.folder}
                type="button"
                onClick={() => setSelectedFolder(g.folder)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedFolder === g.folder
                    ? "bg-[var(--color-navy)] text-white"
                    : "bg-[var(--color-beige)] text-[var(--color-navy)] hover:bg-[var(--color-beige-dark)]"
                }`}
              >
                {g.title} ({g.images.length})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-14">
          {visibleGroups.map((group) => (
            <section key={group.folder}>
              <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)]">
                    {group.title}
                  </h2>
                  <p className="text-sm text-[var(--color-gray-medium)]">{group.subtitle}</p>
                </div>
                <span className="text-xs font-semibold text-[var(--color-gold-dark)] uppercase tracking-wider">
                  {group.images.length} Photos
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {group.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightbox({ src: img.src, title: group.title, name: img.name })}
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--color-gray-light)] bg-[var(--color-beige)] text-left cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={`${group.title} photo ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="absolute bottom-2 left-2 rounded bg-[#0A1628]/80 px-2 py-0.5 text-[10px] font-medium text-white">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="mx-auto max-h-[82vh] w-auto rounded-lg object-contain"
            />
            <p className="mt-3 text-sm font-semibold text-white">{lightbox.title}</p>
            <p className="text-xs text-white/70">{lightbox.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
