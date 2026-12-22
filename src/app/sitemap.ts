import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { serviceMedia } from "@/lib/serviceContent";
import { projectPages } from "@/lib/projects";
import { areas } from "@/lib/areas";
import { districts } from "@/lib/districts";
import { posts } from "@/lib/blog";
import { galleryItems, publicGalleryItems } from "@/lib/galleryData";
import { siteShowcases } from "@/lib/siteShowcase";

const BASE = "https://racontractor.in";

const UPDATED = new Date("2026-12-20");

const abs = (src: string) => (src.startsWith("http") ? src : `${BASE}${src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = UPDATED;

  const homeImages = [
    abs("/images/hero/hero-hyderabad-site.jpg"),
    abs("/images/services/false-ceiling/ceiling-1.jpg"),
    abs("/images/gallery/site-execution-24.jpg"),
    abs("/images/gallery/site-execution-49.jpg"),
    ...siteShowcases.slice(0, 4).flatMap((s) => s.images.slice(0, 2).map(abs)),
  ];

  const galleryImages = [
    ...publicGalleryItems.slice(0, 15).map((g) => abs(g.src)),
    ...siteShowcases.flatMap((s) => s.images.slice(0, 2).map(abs)),
  ];

  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: homeImages },
    ...services.map((s) => {
      const media = serviceMedia(s.slug, s.image);
      const imgs = media.photos.length > 0 ? media.photos.map((p) => abs(p.src)) : [abs(s.image)];
      return {
        url: `${BASE}/services/${s.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        images: imgs,
      };
    }),
    ...projectPages.map((p) => {
      const imgs = p.photoIds
        .map((id) => galleryItems.find((g) => g.id === id)?.src)
        .filter((src): src is string => Boolean(src))
        .map(abs);
      return {
        url: `${BASE}/projects/${p.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        ...(imgs.length > 0 ? { images: imgs } : {}),
      };
    }),
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8, images: services.map((s) => abs(s.image)) },
    { url: `${BASE}/projects`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/gallery`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6, images: galleryImages },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${BASE}/areas`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/areas-we-serve`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    ...districts.map((d) => {
      const imgs = d.photoIds
        .map((id) => galleryItems.find((g) => g.id === id)?.src)
        .filter((src): src is string => Boolean(src))
        .map(abs);
      return {
        url: `${BASE}/${d.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        ...(imgs.length > 0 ? { images: imgs } : {}),
      };
    }),
    ...areas.map((a) => {
      const imgs = (a.photoIds ?? [])
        .map((id) => galleryItems.find((g) => g.id === id)?.src)
        .filter((src): src is string => Boolean(src))
        .map(abs);
      return {
        url: `${BASE}/areas/${a.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(imgs.length > 0 ? { images: imgs } : {}),
      };
    }),
    ...posts.map((b) => ({ url: `${BASE}/blog/${b.slug}`, lastModified: new Date(b.date), changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
