import type { Metadata } from "next";
import Link from "next/link";
import AreasDirectoryClient from "@/components/areas/AreasDirectoryClient";
import { districts } from "@/lib/districts";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Areas We Serve Across Hyderabad & Telangana",
  description:
    "RA Contractor is a commercial interior execution partner serving Hyderabad, Rangareddy, Medchal-Malkajgiri, Sangareddy, Warangal, Hanumakonda, Karimnagar and Khammam districts.",
  alternates: { canonical: "/areas-we-serve" },
  openGraph: {
    title: "Areas We Serve Across Hyderabad & Telangana",
    description:
      "District-wise commercial interior fit-out, false ceiling, gypsum partition, electrical and painting coverage across Telangana.",
    url: "/areas-we-serve",
  },
};

export default function AreasWeServePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Areas We Serve", item: `${siteConfig.url}/areas-we-serve` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <section className="bg-[var(--color-navy)] pt-32 pb-14">
        <div className="container-luxury">
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link> / Areas We Serve
          </nav>
          <h1 className="!text-white text-4xl md:text-5xl font-[family-name:var(--font-playfair)] max-w-4xl">
            Commercial Interior Execution Across Hyderabad &amp; Telangana
          </h1>
          <p className="mt-6 max-w-3xl text-white/80 text-lg leading-relaxed">
            From our Borabanda, Hyderabad headquarters, RA Contractor executes commercial fit-outs, false ceilings, gypsum partitions, electrical works and painting across 8 Telangana districts—mapped accurately by administrative district.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-luxury btn-gold">Request a Quote</Link>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="btn-luxury btn-outline">Call {siteConfig.phone}</a>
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
        <div className="container-luxury max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-3">
            District-Wise Service Directory (8 Telangana Districts)
          </h2>
          <p className="text-sm text-[var(--color-gray-medium)] mb-8">
            Expand any district below to view covered localities, or open the dedicated district page for commercial execution details.
          </p>
          <AreasDirectoryClient districts={districts} />
        </div>
      </section>

      <section className="section section-beige">
        <div className="container-luxury max-w-5xl grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Commercial Execution Services
            </h2>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-[var(--color-gold-dark)] hover:underline">
                    {s.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Hyderabad Locality Pages
            </h2>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="text-sm text-[var(--color-gold-dark)] hover:underline">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[var(--color-gray-medium)]">
              Looking for our original locality index? <Link href="/areas" className="text-[var(--color-gold-dark)] hover:underline">View Hyderabad locality cards →</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
