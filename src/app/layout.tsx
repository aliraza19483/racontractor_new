import Script from "next/script";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { districts } from "@/lib/districts";
import type { Metadata } from "next";
import { playfair, dmSans, cormorant } from "@/lib/fonts";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/common/FloatingActions";
import CookieConsent from "@/components/common/CookieConsent";
import SplashScreen from "@/components/common/SplashScreen";
import "./globals.css";

const TITLE = "RA Contractor Hyderabad | False Ceiling & Turnkey Interior Contractors";
const DESC =
  "Looking for premium false ceiling contractors in Hyderabad? RA Contractor provides expert gypsum boarding, POP design, profile lighting, and turnkey civil interior services across Jubilee Hills, Gachibowli, Banjara Hills, and Madhapur. Call +91 83748 97487 for a free site inspection.";

export const metadata: Metadata = {
  metadataBase: new URL("https://racontractor.in"),
  title: {
    default: TITLE,
    template: "%s | RA Contractor",
  },
  description: DESC,
  alternates: { canonical: "/" },
  authors: [{ name: "RA Contractor" }],
  creator: "RA Contractor",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://racontractor.in",
    siteName: "RA Contractor",
    title: TITLE,
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://racontractor.in/#website",
  url: "https://racontractor.in",
  name: "RA Contractor",
  publisher: { "@id": "https://racontractor.in/#organization" },
  inLanguage: "en-IN",
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
  name: "RA CONTRACTOR",
  alternateName: "RA Contractor",
  image: [
    "https://racontractor.in/images/hero/hero-hyderabad-site.jpg",
    "https://racontractor.in/images/services/false-ceiling/ceiling-1.jpg",
    "https://racontractor.in/images/gallery/site-execution-24.jpg",
    "https://racontractor.in/images/gallery/site-execution-49.jpg",
    "https://racontractor.in/opengraph-image",
  ],
  "@id": "https://racontractor.in/#organization",
  url: "https://racontractor.in",
  telephone: "+91 83748 97487",
  email: "racontractor35@gmail.com",
  description:
    "Premium commercial interior execution, false ceiling and turnkey interior contractors in Hyderabad. Expert office fit-outs, gypsum boarding, POP design, and profile lighting across Jubilee Hills, Gachibowli, Banjara Hills, Madhapur, and all major Hyderabad localities.",
  serviceType: "Contractor",
  knowsAbout: [
    "False Ceiling Design",
    "False Ceiling Installation",
    "3D Ceiling Layout Planning",
    "Gypsum Boarding",
    "POP Ceiling Design",
    "Turnkey Interior Contractors",
    "Profile Lighting Installation",
    "Cove Lighting Design",
    "Moisture Resistant PVC Ceiling",
    "Commercial Interior Execution Hyderabad",
    "Luxury Villa Renovation",
    "Commercial Fit-out Contractor",
    "Wooden Slat Ceiling Design",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Allapur Rd, near JK Point, Swaraj Nagar, Borabanda",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500114",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.4529,
    longitude: 78.4062,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction & Interior Services",
    itemListElement: services.map((sv) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: sv.h1, url: `https://racontractor.in/services/${sv.slug}` },
    })),
  },
  hasMap: "https://maps.app.goo.gl/Fr5AXyx2DzKuqXZN8",
  areaServed: [
    ...districts.map((d) => ({ "@type": "AdministrativeArea", name: `${d.districtName} District, Telangana` })),
    ...areas.map((a) => ({ "@type": "AdministrativeArea", name: `${a.name}, Hyderabad` })),
    { "@type": "City", name: "Hyderabad" },
    { "@type": "State", name: "Telangana" },
  ],
  sameAs: [
    "https://maps.app.goo.gl/Fr5AXyx2DzKuqXZN8",
    "https://www.instagram.com/ra.interior.contractor?xtok=dGdkN2psa2lod3lk",
    "https://www.facebook.com/share/19vQ2LWx58/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body>
        <SplashScreen />
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <CookieConsent />
        </SmoothScrollProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18503078719"
          strategy="lazyOnload"
        />
        <Script id="google-tag-aw" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-18503078719');
          `}
        </Script>
      </body>
    </html>
  );
}
