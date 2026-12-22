import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqList from "@/components/shared/FaqList";
import { districts, getDistrict } from "@/lib/districts";
import { services } from "@/lib/services";
import { galleryItems } from "@/lib/galleryData";
import { siteConfig } from "@/lib/constants";

export const dynamicParams = false;

type Props = { params: Promise<{ district: string }> };

export function generateStaticParams() {
  return districts.map((d) => ({ district: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { district } = await params;
  const d = getDistrict(district);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: { canonical: `/${d.slug}` },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      url: `/${d.slug}`,
    },
  };
}

export default async function DistrictPage({ params }: Props) {
  const { district } = await params;
  const d = getDistrict(district);
  if (!d) notFound();

  const url = `${siteConfig.url}/${d.slug}`;
  const photos = d.photoIds
    .map((id) => galleryItems.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const related = d.relatedDistricts.map((s) => getDistrict(s)).filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: d.h1,
      description: d.metaDescription,
      url,
      serviceType: "Commercial Interior Execution",
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: { "@type": "AdministrativeArea", name: `${d.districtName} District, Telangana` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Areas We Serve", item: `${siteConfig.url}/areas-we-serve` },
        { "@type": "ListItem", position: 3, name: `${d.districtName} District`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}

      <section className="bg-[var(--color-navy)] pt-32 pb-14">
        <div className="container-luxury">
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link> /{" "}
            <Link href="/areas-we-serve" className="hover:text-white">Areas We Serve</Link> / {d.districtName} District
          </nav>
          <h1 className="!text-white text-4xl md:text-5xl font-[family-name:var(--font-playfair)] max-w-4xl">
            {d.h1}
          </h1>
          <p className="mt-6 max-w-3xl text-white/80 text-lg leading-relaxed">{d.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-luxury btn-gold">Request a Quote</Link>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="btn-luxury btn-outline">
              Call {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury btn-outline"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container-luxury grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Commercial Execution Scope in {d.districtName}
            </h2>
            <ul className="space-y-2.5 text-[var(--color-black-soft)] font-[family-name:var(--font-dm-sans)]">
              {d.commercialFocus.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[var(--color-gold-dark)]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mt-10 mb-4">
              Project Planning &amp; Execution
            </h2>
            <p className="text-sm text-[var(--color-gray-medium)] leading-relaxed">{d.executionNote}</p>
          </div>

          <div>
            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Localities Served in {d.districtName} District
            </h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {d.localities.map((loc) =>
                loc.areaSlug ? (
                  <Link
                    key={loc.name}
                    href={`/areas/${loc.areaSlug}`}
                    className="rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-beige)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-navy)] hover:border-[var(--color-gold-dark)] hover:text-[var(--color-gold-dark)]"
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

            {d.neighbouringCorridors && d.neighbouringCorridors.length > 0 && (
              <div className="rounded-lg bg-[var(--color-beige)] p-4 space-y-3 mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
                  Neighbouring Administrative Corridors
                </h3>
                {d.neighbouringCorridors.map((c) => (
                  <p key={c.label} className="text-xs text-[var(--color-gray-medium)] leading-relaxed">
                    <strong className="text-[var(--color-navy)]">{c.label}:</strong> {c.localities.join(", ")}.{" "}
                    {c.districtSlug && (
                      <Link href={`/${c.districtSlug}`} className="text-[var(--color-gold-dark)] hover:underline font-semibold">
                        View {c.districtName} District page →
                      </Link>
                    )}
                  </p>
                ))}
              </div>
            )}

            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mt-8 mb-4">
              Core Interior Services
            </h2>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-[var(--color-gold-dark)] hover:underline">
                    {s.name} in {d.districtName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section section-beige">
          <div className="container-luxury">
            <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-2">
              RA Contractor Commercial Execution Photos
            </h2>
            <p className="mb-6 text-sm text-[var(--color-gray-medium)]">
              Genuine site photographs from RA Contractor commercial fit-out, ceiling and partition projects.{" "}
              <Link href="/gallery" className="text-[var(--color-gold-dark)] hover:underline">
                See all site photos
              </Link>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((g, i) => (
                <div key={g.id} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
                  <Image
                    src={g.src}
                    alt={`${d.districtName} commercial interior execution photo ${i + 1}`}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-light">
        <div className="container-luxury max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            {d.districtName} Commercial Execution FAQ
          </h2>
          <FaqList items={d.faqs} />
        </div>
      </section>

      <section className="section section-beige">
        <div className="container-luxury flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-2">
              Other Telangana Districts We Serve
            </h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {related.map((r) => r && (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`} className="text-sm text-[var(--color-gold-dark)] hover:underline">
                    {r.districtName} District
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/areas-we-serve" className="text-sm font-semibold text-[var(--color-gold-dark)] hover:underline">
                  All 8 Districts →
                </Link>
              </li>
            </ul>
          </div>
          <Link href="/contact" className="btn-luxury btn-gold shrink-0">
            Schedule a Site Visit
          </Link>
        </div>
      </section>
    </>
  );
}
