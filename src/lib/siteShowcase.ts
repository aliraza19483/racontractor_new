export interface SiteShowcaseItem {
  id: string;
  name: string;
  shortName: string;
  location: string;
  workSummary: string;
  category: "Residential" | "Commercial" | "Residential & Commercial";
  images: string[];
}

const enc = (folder: string, file: string) =>
  `/comerical project/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;

export const siteShowcases: SiteShowcaseItem[] = [
  {
    id: "aparna-zicon",
    name: "Aparna Zicon — Block J, Flat 1205",
    shortName: "Aparna Zicon (J-1205)",
    location: "Hyderabad",
    workSummary: "3D feature wall, wooden jali partition, linear profile ceiling, modular kitchen, study & wardrobes.",
    category: "Residential",
    images: [
      "WhatsApp Image 2026-12-15 at 4.51.19 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM (3).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM (5).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.18 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.50.51 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.50.53 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM (4).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.17 PM.jpeg",
    ].map((f) => enc("aparna zicon j block 1205", f)),
  },
  {
    id: "mldtek",
    name: "MLDTEK Pvt Ltd",
    shortName: "MLDTEK Pvt Ltd",
    location: "Hyderabad",
    workSummary: "Commercial office workstations & grid ceilings, plus residential modular kitchen, LED wall panelling & TV unit.",
    category: "Residential & Commercial",
    images: [
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (5).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.54.01 PM (8).jpeg",
      "WhatsApp Image 2026-12-15 at 4.54.01 PM (5).jpeg",
      "WhatsApp Image 2026-12-15 at 4.54.01 PM (6).jpeg",
      "WhatsApp Image 2026-12-15 at 4.54.01 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (3).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (4).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (6).jpeg",
      "WhatsApp Image 2026-12-15 at 4.53.44 PM (7).jpeg",
    ].map((f) => enc("MLDTEK PVT LTD", f)),
  },
  {
    id: "lansum-eldorado",
    name: "Lansum Eldorado — Block A, Flat 505",
    shortName: "Lansum Eldorado (A-505)",
    location: "Narsingi, Hyderabad",
    workSummary: "Geometric profile LED false ceiling, glossy modular kitchen, pooja unit, CNC jali & custom wardrobes.",
    category: "Residential",
    images: [
      "WhatsApp Image 2026-12-15 at 4.42.15 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.14 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.17 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.18 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.21 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.15 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.18 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.17 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.20 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.42.22 PM.jpeg",
    ].map((f) => enc("Lumsum eldorado A block 505", f)),
  },
  {
    id: "aparna-serenity",
    name: "Aparna Serenity — Block I, Flat 506",
    shortName: "Aparna Serenity (I-506)",
    location: "Kompally, Hyderabad",
    workSummary: "Cove false ceiling, navy modular kitchen, TV unit with marble backdrop, bedroom & custom wardrobe.",
    category: "Residential",
    images: [
      "WhatsApp Image 2026-12-15 at 4.51.24 PM (6).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.24 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.24 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.24 PM (5).jpeg",
      "WhatsApp Image 2026-12-15 at 4.51.24 PM (7).jpeg",
    ].map((f) => enc("aparna sherenity i block 506", f)),
  },
  {
    id: "vasavi-grand-iconia",
    name: "Vasavi Grand Iconia — Mr. M. Rao Site",
    shortName: "Vasavi Grand Iconia",
    location: "Hyderabad",
    workSummary: "Linear & square profile LED false ceiling and wooden-finish balcony soffit ceiling.",
    category: "Residential",
    images: [
      "WhatsApp Image 2026-12-15 at 4.44.01 PM (1).jpeg",
      "WhatsApp Image 2026-12-15 at 4.44.01 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.44.02 PM.jpeg",
      "WhatsApp Image 2026-12-15 at 4.44.03 PM.jpeg",
    ].map((f) => enc("Mr m roa Site vasvi grand iconia", f)),
  },
  {
    id: "jayabheri-nirvana",
    name: "Jayabheri The Nirvana",
    shortName: "Jayabheri The Nirvana",
    location: "Gachibowli, Hyderabad",
    workSummary: "Custom panelled wardrobes, study storage & patterned shutter finishes.",
    category: "Residential",
    images: [
      "WhatsApp Image 2026-12-15 at 4.48.16 PM (5).jpeg",
      "WhatsApp Image 2026-12-15 at 4.48.16 PM (2).jpeg",
      "WhatsApp Image 2026-12-15 at 4.48.17 PM (1).jpeg",
    ].map((f) => enc("hayabheri the nirvana", f)),
  },
];
