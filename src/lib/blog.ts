export interface Post {
  slug: string;
  title: string;
  /** Shorter <title> (<= ~44 chars) so Google does not truncate it */
  metaTitle?: string;
  description: string;
  date: string;
  sections: { h: string; p: string[]; table?: { headers: string[]; rows: string[][] } }[];
  related: string[];
  /** Optional callout box shown near the top of the article */
  calloutBox?: { text: string; href: string };
}

export const posts: Post[] = [
  {
    slug: "turnkey-construction-vs-separate-contractors-hyderabad",
    title: "Turnkey Construction vs Hiring Separate Contractors in Hyderabad",
    metaTitle: "Turnkey vs Separate Contractors in Hyderabad",
    description:
      "How turnkey construction compares with hiring civil, electrical, carpentry and painting contractors separately, and which suits your project.",
    date: "2026-10-08",
    sections: [
      {
        h: "What turnkey construction means",
        p: ["In a turnkey project one contractor is responsible for civil work, MEP coordination, interior fit-out and handover under a single contract. You receive an itemised BOQ up front and deal with one accountable team."],
      },
      {
        h: "Hiring separate contractors",
        p: ["Appointing a civil contractor, an electrician, a carpenter and a painter separately can look cheaper on paper, and it gives you direct control over each trade. The trade-off is that you become the project manager: sequencing the trades, resolving clashes between them and chasing delays."],
      },
      {
        h: "How to decide",
        p: [
          "Turnkey usually suits owners who want a single point of responsibility, a fixed scope in writing and less day-to-day coordination. Separate contractors can suit small, single-trade jobs or owners who have time and site experience.",
          "Whichever route you take, insist on a written scope, an itemised BOQ and a clear payment schedule tied to completed work.",
        ],
      },
    ],
    related: ["turnkey-construction-hyderabad", "civil-contractors-hyderabad"],
  },
  {
    slug: "how-to-choose-a-civil-contractor-in-hyderabad",
    title: "How to Choose a Civil Contractor in Hyderabad",
    description: "A practical checklist for comparing civil contractors in Hyderabad: scope, BOQ, site supervision, references and payment terms.",
    date: "2026-10-08",
    sections: [
      {
        h: "Ask for an itemised BOQ",
        p: ["A BOQ lists each work item, quantity and rate. Compare quotes line by line rather than by total, because a low total often hides excluded items."],
      },
      {
        h: "Check completed work",
        p: ["Ask to see completed projects similar to yours and, where possible, speak to previous clients. Online reviews that name the type of work and location are more useful than generic praise."],
      },
      {
        h: "Understand supervision and payments",
        p: ["Find out who manages the site daily, how progress is reported and how payments are linked to completed milestones. Clear answers here prevent most disputes later."],
      },
    ],
    related: ["civil-contractors-hyderabad", "turnkey-construction-hyderabad"],
  },
  {
    slug: "what-affects-interior-design-cost-in-hyderabad",
    title: "What Affects Interior Design Cost in Hyderabad",
    description: "The main factors that decide interior costs in Hyderabad: scope, area, materials, hardware, ceilings, lighting and site conditions.",
    date: "2026-10-08",
    sections: [
      {
        h: "Scope and area",
        p: ["A full-home interior covering carpentry, ceilings, lighting and painting costs differently from a single-room makeover. Built-up area and the number of custom units are the biggest drivers."],
      },
      {
        h: "Materials, finishes and hardware",
        p: ["Laminate, acrylic, veneer and PU finishes are priced differently, as are soft-close fittings and countertop materials. Ask your contractor to name the brand and grade of each material in the BOQ."],
      },
      {
        h: "Ceilings, electrical and site conditions",
        p: ["False ceilings with cove lighting, extra electrical points and repair work on existing surfaces all add to scope. A site inspection is the only reliable way to get an accurate quote."],
      },
    ],
    related: ["home-interior-design-hyderabad", "false-ceiling-hyderabad", "modular-kitchen-hyderabad"],
  },
  {
    slug: "things-to-check-before-hiring-a-contractor-in-hyderabad",
    title: "Things to Check Before Hiring a Construction Contractor in Hyderabad",
    metaTitle: "Hiring a Contractor in Hyderabad: Checklist",
    description: "A short checklist before signing with a construction or interior contractor in Hyderabad.",
    date: "2026-10-08",
    sections: [
      {
        h: "Before you sign",
        p: ["Get the scope, BOQ, timeline and payment schedule in writing. Confirm what is excluded, who supplies materials, and how changes to the scope are priced."],
      },
      {
        h: "During the project",
        p: ["Ask for regular progress updates with photos, and inspect work at each payment milestone before releasing the next instalment."],
      },
      {
        h: "At handover",
        p: ["Request warranty terms and any documentation in writing, and do a walkthrough with a snag list before final payment."],
      },
    ],
    related: ["turnkey-construction-hyderabad", "commercial-interior-contractors-hyderabad"],
  },
  {
    slug: "false-ceiling-cost-per-sq-ft-hyderabad",
    title: "False Ceiling Cost per Sq Ft in Hyderabad: What Decides the Rate",
    metaTitle: "False Ceiling Cost per Sq Ft in Hyderabad",
    description: "What decides the per sq ft rate of a false ceiling in Hyderabad: ceiling type, design, lighting, height, a quick price range table and how to compare quotes properly.",
    date: "2026-11-28",
    /** calloutBox shown near the top of the article page */
    calloutBox: {
      text: "Explore our custom false ceiling design services in Hyderabad",
      href: "/services/false-ceiling-hyderabad",
    },
    sections: [
      {
        h: "Ceiling type changes the rate",
        p: ["Gypsum board, POP, grid ceilings with mineral-fibre or metal tiles, and wood or PVC panel ceilings are all priced differently. A plain flat gypsum ceiling costs less than a multi-level design with cove lighting, and acoustic or wood-finish panels sit higher again."],
      },
      {
        h: "Indicative price ranges per sq ft (Hyderabad, 2026)",
        p: [
          "The table below gives rough starting ranges. Your actual rate will depend on ceiling height, design complexity, number of lighting points and site conditions. These figures include framing, boards, putty and painting but exclude lighting fixtures unless noted.",
        ],
        table: {
          headers: ["Ceiling Type", "Approx. Range (₹ per sq ft)", "Best For"],
          rows: [
            ["Plain gypsum board (flat)", "55 – 85", "Bedrooms, corridors, budget builds"],
            ["Gypsum with cove lighting design", "90 – 140", "Living rooms, master bedrooms"],
            ["POP with mouldings / patterns", "75 – 130", "Decorative rooms, dining areas"],
            ["Wooden slat / panel ceiling", "150 – 280", "Living rooms, lobbies, premium offices"],
            ["Grid ceiling (mineral fibre)", "55 – 90", "Offices, clinics, commercial spaces"],
            ["Multi-level designer ceiling", "120 – 200+", "Luxury villas, showrooms"],
          ],
        },
      },
      {
        h: "Design, height and lighting",
        p: ["More levels, curves and cove profiles mean more framing and finishing time. Ceiling height, the number of light points and the type of lights (profile lights, spots, cove strips) also change the final amount, so a rate quoted without the design is only a rough guide."],
      },
      {
        h: "How to compare quotes",
        p: [
          "Ask every contractor to quote against the same drawing and to state whether the rate includes framing, boards, putty, painting, lighting points and wiring, or only the ceiling structure. Also check whether the area is measured as flat floor area or as the actual ceiling surface, because this changes the total.",
          "A site inspection and itemised BOQ is the only reliable way to get an accurate figure for your space.",
        ],
      },
    ],
    related: ["false-ceiling-hyderabad", "electrical-contractors-hyderabad", "painting-contractors-hyderabad"],
  },
  {
    slug: "2bhk-3bhk-interior-cost-hyderabad",
    title: "2 BHK and 3 BHK Interior Cost in Hyderabad: What a Quote Should Include",
    metaTitle: "2 BHK & 3 BHK Interior Cost in Hyderabad",
    description: "A checklist of what a 2 BHK or 3 BHK interior quote in Hyderabad should list, so you can compare contractors line by line.",
    date: "2026-10-11",
    sections: [
      {
        h: "Start with the scope",
        p: ["Decide which rooms and items are included: wardrobes, TV unit, kitchen, false ceiling, lighting, painting, wall panelling, study unit. Two quotes can differ by a large amount simply because one covers more items than the other."],
      },
      {
        h: "What an itemised BOQ should show",
        p: ["Each item with its size or quantity, material and finish, brand or grade of hardware, and rate. Look for separate lines for electrical points, ceiling work and painting rather than a single lump sum for the whole flat."],
      },
      {
        h: "What can change the final amount",
        p: [
          "Changes made after work starts, extra electrical points, repairs found after opening walls or ceilings, and upgrades in material grade are the usual reasons for cost increases. Ask how such changes will be priced before you sign.",
          "Flat size, finishes and number of custom units set the budget, so request a quote after a site visit instead of relying on a generic per sq ft number.",
        ],
      },
    ],
    related: ["home-interior-design-hyderabad", "modular-kitchen-hyderabad", "carpentry-wardrobes-hyderabad"],
  },
  {
    slug: "interior-contractor-vs-interior-designer-hyderabad",
    title: "Interior Contractor vs Interior Designer in Hyderabad: Why You May Not Need Both",
    metaTitle: "Contractor vs Designer in Hyderabad — One Roof",
    description: "Why hiring a contractor who also handles layout planning and design — like RA Contractor — saves coordination, cost and time compared with engaging separate firms in Hyderabad.",
    date: "2026-11-28",
    sections: [
      {
        h: "The traditional split — and why it is outdated",
        p: [
          "Traditionally, an interior designer creates the concept, mood boards and drawings, and then a separate contractor executes the work on site. This two-team model can work for very large or brand-sensitive projects, but for most homes and offices in Hyderabad it adds an unnecessary layer of coordination, cost and finger-pointing.",
        ],
      },
      {
        h: "Design + execution under one roof at RA Contractor",
        p: [
          "At RA Contractor, we provide both layout and design planning and turnkey execution under one contract. Our team handles 3D ceiling layout design, space planning, material and finish selection, and then executes the civil, electrical, ceiling, carpentry and painting work on site — with a single BOQ, single point of accountability and no coordination gaps.",
          "This means you do not need to hire a separate designer and then a separate contractor. You get one team that designs, quotes and builds — which saves time, reduces miscommunication and keeps costs transparent.",
        ],
      },
      {
        h: "What our design-and-build scope covers",
        p: [
          "Layout and space planning for every room, 3D false ceiling design with lighting positions, material and finish selection (laminates, veneers, tiles, paint shades), furniture and storage layouts, and modular kitchen ergonomics — all confirmed with you before execution begins.",
        ],
      },
      {
        h: "When this approach works best",
        p: [
          "This design + execution model is ideal for 2 and 3 BHK apartment interiors, villa renovations, office fit-outs and commercial spaces where you want a single accountable team from concept to handover. If you already have architectural drawings, we can execute against them too — either way, the result is one contract, one BOQ and one team.",
        ],
      },
    ],
    related: ["home-interior-design-hyderabad", "turnkey-construction-hyderabad", "false-ceiling-hyderabad", "commercial-interior-contractors-hyderabad"],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
