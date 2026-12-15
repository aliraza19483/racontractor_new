import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import DemoProjectsClient, { type SiteGroup } from "@/components/demo/DemoProjectsClient";

export const metadata: Metadata = {
  title: "Demo — Site-Wise Project Photos",
  robots: { index: false, follow: false },
};

const SITE_LABELS: Record<string, { title: string; subtitle: string }> = {
  "aparna sherenity i block 506": {
    title: "Aparna Serenity — Block I, Flat 506",
    subtitle: "TV unit, modular kitchen, bedroom & custom wardrobe",
  },
  "aparna zicon j block 1205": {
    title: "Aparna Zicon — Block J, Flat 1205",
    subtitle: "3D feature wall, wooden jali partition, modular kitchen, study & wardrobes",
  },
  "hayabheri the nirvana": {
    title: "Jayabheri The Nirvana",
    subtitle: "Panelled wardrobes & custom patterned shutters",
  },
  "Lumsum eldorado A block 505": {
    title: "Lansum Eldorado — Block A, Flat 505",
    subtitle: "Profile ceiling lighting, modular kitchen, pooja unit, CNC jali & wardrobes",
  },
  "MLDTEK PVT LTD": {
    title: "MLDTEK Pvt Ltd (Residential & Commercial)",
    subtitle: "Office workstations, acoustic grid ceiling, modular kitchen, TV unit & wall panelling",
  },
  "Mr m roa Site vasvi grand iconia": {
    title: "Vasavi Grand Iconia — Mr. M. Rao Site",
    subtitle: "Profile LED false ceiling & wooden-finish balcony ceiling",
  },
};

export default function DemoProjectsPage() {
  const baseDir = path.join(process.cwd(), "public", "comerical project");
  const dirs = fs
    .readdirSync(baseDir)
    .filter((d) => fs.statSync(path.join(baseDir, d)).isDirectory());

  const groups: SiteGroup[] = dirs.map((folder) => {
    const files = fs
      .readdirSync(path.join(baseDir, folder))
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort();

    const meta = SITE_LABELS[folder] ?? { title: folder, subtitle: "Site photos" };
    return {
      folder,
      title: meta.title,
      subtitle: meta.subtitle,
      images: files.map((file) => ({
        name: file,
        src: `/comerical project/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`,
      })),
    };
  });

  return <DemoProjectsClient groups={groups} />;
}
