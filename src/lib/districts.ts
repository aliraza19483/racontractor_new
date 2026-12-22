export interface DistrictLocality {
  name: string;
  /** Existing /areas/[slug] page if one exists */
  areaSlug?: string;
}

export interface NeighbouringCorridor {
  label: string;
  districtName: string;
  districtSlug?: string;
  localities: string[];
}

export interface DistrictPageData {
  slug: string;
  districtName: string;
  clusterName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  commercialFocus: string[];
  localities: DistrictLocality[];
  neighbouringCorridors?: NeighbouringCorridor[];
  executionNote: string;
  relatedDistricts: string[];
  faqs: { q: string; a: string }[];
  /** Gallery photo IDs for genuine commercial execution photos */
  photoIds: number[];
}

export const districts: DistrictPageData[] = [
  {
    slug: "commercial-interior-contractors-hyderabad",
    districtName: "Hyderabad",
    clusterName: "Hyderabad + Rangareddy",
    metaTitle: "Commercial Interior Contractors in Hyderabad",
    metaDescription:
      "Commercial interior execution partner in Hyderabad for offices, clinics, showrooms and retail spaces. False ceilings, gypsum partitions, electrical, painting & turnkey fit-outs.",
    h1: "Commercial Interior Contractors in Hyderabad",
    tagline: "Turnkey commercial fit-outs, false ceilings, gypsum partitions & MEP execution from our Borabanda hub",
    intro:
      "From our base in Borabanda, RA Contractor executes commercial interiors, office fit-outs, showrooms, clinics and retail spaces across Hyderabad District. We work against an itemised BOQ with a dedicated site manager handling false ceilings, gypsum partitions, concealed electrical, painting and carpentry under one contract.",
    commercialFocus: [
      "Corporate office interiors, cabins & workstation fit-outs",
      "Retail showrooms, boutiques & jewellery/auto displays",
      "Clinics, diagnostic centres & hospitality interiors",
      "Gypsum & acoustic grid false ceilings with profile lighting",
      "Drywall gypsum partitions, acoustic walls & glass framing",
      "Commercial electrical, DB panels, networking & painting",
    ],
    localities: [
      { name: "Jubilee Hills", areaSlug: "jubilee-hills-hyderabad" },
      { name: "Banjara Hills", areaSlug: "banjara-hills-hyderabad" },
      { name: "Film Nagar", areaSlug: "film-nagar-hyderabad" },
      { name: "Yousufguda", areaSlug: "yousufguda-hyderabad" },
      { name: "Borabanda", areaSlug: "borabanda-hyderabad" },
      { name: "Ameerpet", areaSlug: "ameerpet-hyderabad" },
      { name: "Begumpet", areaSlug: "begumpet-hyderabad" },
      { name: "Secunderabad", areaSlug: "secunderabad-hyderabad" },
      { name: "Somajiguda" },
      { name: "Panjagutta" },
      { name: "Khairatabad" },
      { name: "Abids & Nampally" },
      { name: "Himayatnagar" },
    ],
    neighbouringCorridors: [
      {
        label: "West Hyderabad IT & Commercial Corridor (Rangareddy District)",
        districtName: "Rangareddy",
        districtSlug: "commercial-interior-contractors-rangareddy",
        localities: ["HITEC City", "Madhapur", "Gachibowli", "Financial District", "Kondapur", "Kokapet", "Manikonda", "Attapur", "Rajendranagar"],
      },
      {
        label: "North & East Metro Corridor (Medchal-Malkajgiri District)",
        districtName: "Medchal-Malkajgiri",
        districtSlug: "commercial-interior-contractors-medchal-malkajgiri",
        localities: ["Kukatpally (KPHB)", "Kompally", "Balanagar", "Uppal", "ECIL", "Sainikpuri"],
      },
    ],
    executionNote:
      "Commercial buildings in central Hyderabad (Banjara Hills, Jubilee Hills, Begumpet, Somajiguda) often require night-shift or phased noisy work, lift-booking coordination and landlord fit-out compliance. We plan material entry and site schedules around your building management rules.",
    relatedDistricts: [
      "commercial-interior-contractors-rangareddy",
      "commercial-interior-contractors-medchal-malkajgiri",
      "commercial-interior-contractors-sangareddy",
    ],
    faqs: [
      {
        q: "Do you execute commercial interior projects from architect drawings in Hyderabad?",
        a: "Yes. We regularly work as the commercial interior execution partner for architects, designers and corporate facility teams across Hyderabad, quoting line by line against an itemised BOQ.",
      },
      {
        q: "Can you handle office fit-outs in occupied Hyderabad commercial buildings?",
        a: "Yes. We phase noisy ceiling, partition and electrical work after business hours or over weekends so neighbouring tenants and ongoing operations are not disturbed.",
      },
      {
        q: "Do you cover false ceilings, gypsum partitions and electrical together?",
        a: "Yes. Ceiling grids, gypsum partitions, concealed wiring, DB panels, PVC/fluted wall panelling and painting are executed by our coordinated teams under one contract.",
      },
    ],
    photoIds: [24, 28, 30, 32, 35, 38],
  },
  {
    slug: "commercial-interior-contractors-rangareddy",
    districtName: "Rangareddy",
    clusterName: "Hyderabad + Rangareddy",
    metaTitle: "Commercial Interior Contractors in Rangareddy",
    metaDescription:
      "Commercial interior execution in Rangareddy District: HITEC City, Gachibowli, Financial District, Kokapet, Shamshabad, Adibatla & Rajendranagar. Itemised BOQ & turnkey delivery.",
    h1: "Commercial Interior Contractors in Rangareddy",
    tagline: "IT corridor office fit-outs, tech-park ceilings, industrial parks & commercial interiors across Rangareddy",
    intro:
      "Rangareddy District hosts Hyderabad's primary IT, biotech, aerospace and airport-corridor commercial hubs—from HITEC City, Gachibowli and Financial District to Shamshabad, Tukkuguda and Adibatla. RA Contractor delivers turnkey commercial interior execution, acoustic grid ceilings, drywall gypsum partitions, electrical and painting with strict timeline discipline.",
    commercialFocus: [
      "Tech-park offices, co-working floors & conference rooms",
      "Aerospace, pharma & industrial office fit-outs (Adibatla, Shamshabad)",
      "Showrooms, retail units & commercial plazas",
      "Modular acoustic grid ceilings & linear profile lighting",
      "Fire-rated & acoustic gypsum drywall partitions",
      "PVC, WPC & fluted wall panelling and commercial painting",
    ],
    localities: [
      { name: "HITEC City", areaSlug: "hitec-city-hyderabad" },
      { name: "Madhapur", areaSlug: "madhapur-hyderabad" },
      { name: "Gachibowli", areaSlug: "gachibowli-hyderabad" },
      { name: "Financial District", areaSlug: "financial-district-hyderabad" },
      { name: "Kokapet", areaSlug: "kokapet-hyderabad" },
      { name: "Kondapur", areaSlug: "kondapur-hyderabad" },
      { name: "Manikonda", areaSlug: "manikonda-hyderabad" },
      { name: "Miyapur", areaSlug: "miyapur-hyderabad" },
      { name: "Nanakramguda" },
      { name: "Raidurg" },
      { name: "Narsingi" },
      { name: "Nallagandla" },
      { name: "Serilingampally" },
      { name: "Hafeezpet" },
      { name: "Madinaguda" },
      { name: "Chandanagar" },
      { name: "Lingampally" },
      { name: "Mokila" },
      { name: "Shankarpally" },
      { name: "Shamshabad" },
      { name: "Tukkuguda" },
      { name: "Adibatla" },
      { name: "Attapur" },
      { name: "Rajendranagar" },
    ],
    neighbouringCorridors: [
      {
        label: "West Metro Corridor (Administratively in Sangareddy District)",
        districtName: "Sangareddy",
        districtSlug: "commercial-interior-contractors-sangareddy",
        localities: ["Tellapur", "Patancheru", "Ameenpur", "Beeramguda", "Kollur"],
      },
    ],
    executionNote:
      "Tech parks in HITEC City, Nanakramguda and Financial District enforce strict landlord fit-out guidelines, gate passes and safety compliance. We align material grades, BOQ specifications and work shifts with your facility team before mobilisation.",
    relatedDistricts: [
      "commercial-interior-contractors-hyderabad",
      "commercial-interior-contractors-sangareddy",
      "commercial-interior-contractors-medchal-malkajgiri",
    ],
    faqs: [
      {
        q: "Do you take up commercial fit-outs near Shamshabad, Tukkuguda and Adibatla?",
        a: "Yes. We execute office interiors, admin blocks, ceilings, partitions, electrical and painting across southern Rangareddy corridors including Shamshabad, Tukkuguda, Adibatla and Rajendranagar.",
      },
      {
        q: "Can you follow IT-park landlord fit-out rules in Gachibowli and Financial District?",
        a: "Yes. Share the landlord's fit-out manual during the site visit; we specify compliant gypsum, acoustic tiles, wiring and safety practices in the BOQ.",
      },
    ],
    photoIds: [24, 28, 30, 35, 11, 12],
  },
  {
    slug: "commercial-interior-contractors-medchal-malkajgiri",
    districtName: "Medchal-Malkajgiri",
    clusterName: "Medchal-Malkajgiri",
    metaTitle: "Commercial Interior Contractors in Medchal-Malkajgiri",
    metaDescription:
      "Commercial interior execution in Medchal-Malkajgiri: Kompally, KPHB, Balanagar, Jeedimetla, Uppal, ECIL, Sainikpuri & Bachupally. Ceilings, partitions, electrical & fit-outs.",
    h1: "Commercial Interior Contractors in Medchal-Malkajgiri",
    tagline: "Commercial showrooms, industrial office blocks, clinics & fit-outs across northern and eastern Hyderabad suburbs",
    intro:
      "Medchal-Malkajgiri spans major industrial estates (Balanagar, Jeedimetla, Uppal, ECIL), high-street commercial belts (KPHB, Kompally, Bowenpally, Sainikpuri) and fast-growing institutional corridors (Bachupally, Medchal, Shamirpet, Ghatkesar). RA Contractor handles end-to-end commercial fit-outs, false ceilings, partitions, electrical and painting across the district.",
    commercialFocus: [
      "Industrial admin offices & factory fit-outs (Balanagar, Jeedimetla, Uppal)",
      "High-street showrooms, clinics & coaching centres (KPHB, Kompally, ECIL)",
      "Grid & gypsum false ceilings with LED profile lighting",
      "Gypsum drywall partitions & acoustic cabin enclosures",
      "Commercial electrical distribution, lighting & earthing",
      "Interior & exterior commercial painting and wall panelling",
    ],
    localities: [
      { name: "Kompally", areaSlug: "kompally-hyderabad" },
      { name: "Kukatpally (KPHB)", areaSlug: "kukatpally-hyderabad" },
      { name: "Balanagar" },
      { name: "Bowenpally" },
      { name: "Suchitra" },
      { name: "Alwal" },
      { name: "Quthbullapur" },
      { name: "Jeedimetla" },
      { name: "Medchal" },
      { name: "Shamirpet" },
      { name: "Gundlapochampally" },
      { name: "Bachupally" },
      { name: "Nizampet" },
      { name: "Pragathi Nagar" },
      { name: "Gajularamaram" },
      { name: "Ghatkesar" },
      { name: "Uppal" },
      { name: "Nagaram" },
      { name: "Keesara" },
      { name: "Malkajgiri" },
      { name: "ECIL" },
      { name: "Sainikpuri" },
      { name: "Kapra" },
    ],
    neighbouringCorridors: [
      {
        label: "Cantonment & Central Twin-City Areas (Hyderabad District)",
        districtName: "Hyderabad",
        districtSlug: "commercial-interior-contractors-hyderabad",
        localities: ["Secunderabad", "Begumpet", "Ameerpet", "Borabanda"],
      },
    ],
    executionNote:
      "Because our Borabanda office sits close to Balanagar, KPHB and Bowenpally, site inspections and daily supervision across Medchal-Malkajgiri are fast to schedule with transparent BOQ pricing.",
    relatedDistricts: [
      "commercial-interior-contractors-hyderabad",
      "commercial-interior-contractors-rangareddy",
      "commercial-interior-contractors-sangareddy",
    ],
    faqs: [
      {
        q: "Do you handle factory admin offices and commercial halls in Jeedimetla, Balanagar and Uppal?",
        a: "Yes. We execute partition framing, grid and gypsum ceilings, electrical wiring, wall panelling and painting for industrial offices and commercial halls.",
      },
      {
        q: "Can you fit out retail showrooms or clinics in Kompally, KPHB and Sainikpuri?",
        a: "Yes. We deliver complete showroom and clinic interiors—ceilings, lighting, counters, partitions and painting—against a clear timeline and BOQ.",
      },
    ],
    photoIds: [11, 12, 13, 24, 32, 38],
  },
  {
    slug: "commercial-interior-contractors-sangareddy",
    districtName: "Sangareddy",
    clusterName: "Sangareddy",
    metaTitle: "Commercial Interior Contractors in Sangareddy",
    metaDescription:
      "Commercial interior & industrial office execution in Sangareddy District: Patancheru, Isnapur, Pashamylaram, Bollaram, Tellapur, Kollur, Ameenpur & Sangareddy Town.",
    h1: "Commercial Interior Contractors in Sangareddy",
    tagline: "Industrial park offices, pharma/manufacturing admin fit-outs & commercial spaces across Sangareddy District",
    intro:
      "Sangareddy District combines major industrial corridors (Patancheru, Pashamylaram, Bollaram Industrial Area, Isnapur, Rudraram) with rapidly expanding commercial and residential zones (Tellapur, Kollur, Ameenpur, Beeramguda) and district hubs (Sangareddy Town, Sadasivpet, Zaheerabad, Jogipet). RA Contractor provides reliable commercial interior execution, false ceilings, partitions, electrical and civil finishing.",
    commercialFocus: [
      "Pharma, manufacturing & industrial admin office fit-outs",
      "Commercial plazas, retail outlets & clinics in Tellapur, Kollur & Ameenpur",
      "Acoustic grid ceilings, gypsum ceilings & concealed lighting",
      "Gypsum drywall partitions & conference room acoustics",
      "Industrial-grade painting, epoxy/wall finishes & electrical works",
    ],
    localities: [
      { name: "Sangareddy Town" },
      { name: "Patancheru" },
      { name: "Isnapur" },
      { name: "Pashamylaram" },
      { name: "Bollaram Industrial Area" },
      { name: "Tellapur" },
      { name: "Kollur" },
      { name: "Ameenpur" },
      { name: "Beeramguda" },
      { name: "Rudraram" },
      { name: "Zaheerabad" },
      { name: "Sadasivpet" },
      { name: "Jogipet" },
    ],
    executionNote:
      "For industrial estates in Patancheru, Pashamylaram and Bollaram, we coordinate safety gear, gate permissions and phased execution around plant operations, with itemised BOQs for corporate approvals.",
    relatedDistricts: [
      "commercial-interior-contractors-rangareddy",
      "commercial-interior-contractors-medchal-malkajgiri",
      "commercial-interior-contractors-hyderabad",
    ],
    faqs: [
      {
        q: "Do you execute commercial and office interiors in Patancheru, Pashamylaram and Bollaram?",
        a: "Yes. We handle office fit-outs, ceilings, drywall partitions, electrical work and painting for industrial and commercial facilities across Sangareddy District.",
      },
      {
        q: "Are Tellapur, Kollur and Ameenpur covered under your Sangareddy service area?",
        a: "Yes. Administratively part of Sangareddy District along the West Hyderabad ORR corridor, Tellapur, Kollur, Ameenpur and Beeramguda are among our active commercial and residential zones.",
      },
    ],
    photoIds: [11, 13, 24, 28, 35, 38],
  },
  {
    slug: "commercial-interior-contractors-warangal",
    districtName: "Warangal",
    clusterName: "Warangal + Hanumakonda",
    metaTitle: "Commercial Interior Contractors in Warangal",
    metaDescription:
      "Commercial interior execution partner for Warangal District: showrooms, offices, clinics, false ceilings, gypsum partitions, electrical & painting in Warangal City, Enumamula & Narsampet.",
    h1: "Commercial Interior Contractors in Warangal",
    tagline: "Turnkey commercial fit-outs, showroom interiors, false ceilings & MEP execution in Warangal District",
    intro:
      "As Telangana's second-largest urban market, Warangal District sees strong demand for modern retail showrooms, corporate branch offices, diagnostic clinics and commercial complexes across Warangal City, Enumamula and Narsampet. RA Contractor undertakes structured commercial interior execution projects in Warangal with BOQ clarity, material planning and dedicated site supervision.",
    commercialFocus: [
      "Retail showrooms, banks & commercial branch fit-outs",
      "Hospitals, diagnostic clinics & educational interiors",
      "Gypsum & grid false ceilings with profile & cove lighting",
      "Drywall gypsum partitions, PVC & fluted wall panelling",
      "Concealed electrical, distribution boards & commercial painting",
    ],
    localities: [
      { name: "Warangal City" },
      { name: "Enumamula" },
      { name: "Narsampet" },
    ],
    neighbouringCorridors: [
      {
        label: "Twin-City Commercial Hub (Hanumakonda District)",
        districtName: "Hanumakonda",
        districtSlug: "commercial-interior-contractors-hanumakonda",
        localities: ["Hanumakonda City", "Kazipet", "Subedari", "Balasamudram", "Nakkalagutta", "Hunter Road", "Mulugu Road", "Madikonda", "Hasanparthy", "Parkal"],
      },
      {
        label: "Adjacent Regional Districts (Project-Scope Execution)",
        districtName: "Jayashankar Bhupalpally & Jangaon",
        localities: ["Bhupalpally (Jayashankar Bhupalpally District)", "Jangaon (Jangaon District)"],
      },
    ],
    executionNote:
      "For outstation commercial projects in Warangal and neighbouring corridors, we conduct a detailed site survey, finalise an itemised BOQ and schedule material logistics and dedicated crews to deliver within committed timelines.",
    relatedDistricts: [
      "commercial-interior-contractors-hanumakonda",
      "commercial-interior-contractors-karimnagar",
      "commercial-interior-contractors-khammam",
    ],
    faqs: [
      {
        q: "How does RA Contractor manage commercial projects in Warangal from Hyderabad?",
        a: "We inspect the site in Warangal, finalise drawings and an itemised BOQ, and deploy a dedicated site supervisor and trade crew for the full execution window until handover.",
      },
      {
        q: "What minimum project types do you take up in Warangal District?",
        a: "We focus on commercial fit-outs—offices, showrooms, clinics, coaching centres and commercial halls—covering ceilings, partitions, electrical, panelling and painting under one contract.",
      },
    ],
    photoIds: [24, 28, 30, 32, 35, 38],
  },
  {
    slug: "commercial-interior-contractors-hanumakonda",
    districtName: "Hanumakonda",
    clusterName: "Warangal + Hanumakonda",
    metaTitle: "Commercial Interior Contractors in Hanumakonda",
    metaDescription:
      "Commercial interior fit-out & office execution in Hanumakonda District: Hanumakonda City, Kazipet, Subedari, Balasamudram, Nakkalagutta, Hunter Road, Mulugu Road, Madikonda & Parkal.",
    h1: "Commercial Interior Contractors in Hanumakonda",
    tagline: "Office interiors, medical/educational fit-outs, false ceilings & gypsum partitions across Hanumakonda District",
    intro:
      "Hanumakonda District forms the commercial, institutional and healthcare core of the Warangal–Hanumakonda–Kazipet tri-city region. From Subedari, Balasamudram and Nakkalagutta to Hunter Road, Mulugu Road, Kazipet, Madikonda IT Park corridor, Hasanparthy and Parkal, RA Contractor delivers end-to-end commercial interior execution with transparent BOQ pricing.",
    commercialFocus: [
      "Corporate & IT-corridor office interiors (Madikonda, Subedari, Nakkalagutta)",
      "Clinics, hospitals, labs & educational institutions",
      "Showrooms & commercial complexes along Hunter Road & Mulugu Road",
      "False ceilings (gypsum & mineral-fibre grid) with profile lighting",
      "Gypsum partitions, PVC/fluted wall panelling, electrical & painting",
    ],
    localities: [
      { name: "Hanumakonda City" },
      { name: "Kazipet" },
      { name: "Subedari" },
      { name: "Balasamudram" },
      { name: "Nakkalagutta" },
      { name: "Hunter Road" },
      { name: "Mulugu Road" },
      { name: "Madikonda" },
      { name: "Hasanparthy" },
      { name: "Parkal" },
    ],
    neighbouringCorridors: [
      {
        label: "Twin-City Commercial Hub (Warangal District)",
        districtName: "Warangal",
        districtSlug: "commercial-interior-contractors-warangal",
        localities: ["Warangal City", "Enumamula", "Narsampet"],
      },
    ],
    executionNote:
      "Hanumakonda projects—especially along Hunter Road, Nakkalagutta and Madikonda—often combine multiple trades (ceiling, drywall, electrical, panelling and painting). Executing them under one contractor prevents delays between outstation vendors.",
    relatedDistricts: [
      "commercial-interior-contractors-warangal",
      "commercial-interior-contractors-karimnagar",
      "commercial-interior-contractors-hyderabad",
    ],
    faqs: [
      {
        q: "Do you cover Kazipet, Madikonda and Subedari in Hanumakonda District?",
        a: "Yes. We execute commercial fit-outs, ceilings, partitions, electrical and painting across Hanumakonda City, Kazipet, Subedari, Balasamudram, Nakkalagutta, Madikonda, Hasanparthy and Parkal.",
      },
      {
        q: "Can you provide a complete BOQ for a commercial showroom or clinic in Hanumakonda?",
        a: "Yes. After a site measurement and scope review, we provide an itemised BOQ covering materials, finishes, electrical points and execution timelines.",
      },
    ],
    photoIds: [24, 30, 32, 34, 35, 38],
  },
  {
    slug: "commercial-interior-contractors-karimnagar",
    districtName: "Karimnagar",
    clusterName: "Karimnagar",
    metaTitle: "Commercial Interior Contractors in Karimnagar",
    metaDescription:
      "Commercial interior execution in Karimnagar District: Karimnagar City, Kothirampur, Mukarampura, Mankammathota, Bhagathnagar, Jyothinagar, Bommakal & Huzurabad. Ceilings, partitions & fit-outs.",
    h1: "Commercial Interior Contractors in Karimnagar",
    tagline: "Showroom fit-outs, offices, clinics, false ceilings & turnkey interior execution in Karimnagar District",
    intro:
      "Karimnagar is a fast-growing commercial, banking and healthcare centre in northern Telangana. RA Contractor partners with business owners, clinics, banks and commercial developers across Karimnagar City, Kothirampur, Mukarampura, Mankammathota, Bhagathnagar, Jyothinagar, Bommakal, Huzurabad, Jammikunta, Choppadandi and Gangadhara for structured commercial interior execution.",
    commercialFocus: [
      "Commercial showrooms, retail stores & bank branch fit-outs",
      "Healthcare clinics, diagnostic centres & office interiors",
      "Gypsum & acoustic grid false ceilings with cove/profile lighting",
      "Gypsum drywall partitions, PVC & fluted wall panelling",
      "Commercial electrical works, DB setup & interior/exterior painting",
    ],
    localities: [
      { name: "Karimnagar City" },
      { name: "Kothirampur" },
      { name: "Mukarampura" },
      { name: "Mankammathota" },
      { name: "Bhagathnagar" },
      { name: "Jyothinagar" },
      { name: "Bommakal" },
      { name: "Huzurabad" },
      { name: "Jammikunta" },
      { name: "Choppadandi" },
      { name: "Gangadhara" },
    ],
    neighbouringCorridors: [
      {
        label: "Neighbouring Northern Telangana Districts (Project-Scope Execution)",
        districtName: "Rajanna Sircilla & Peddapalli",
        localities: ["Vemulawada (Rajanna Sircilla District)", "Sircilla (Rajanna Sircilla District)", "Peddapalli (Peddapalli District)"],
      },
    ],
    executionNote:
      "For Karimnagar and neighbouring Rajanna Sircilla / Peddapalli commercial projects, we align material procurement and site supervision under a single itemised BOQ so finishing quality matches Hyderabad commercial standards.",
    relatedDistricts: [
      "commercial-interior-contractors-hanumakonda",
      "commercial-interior-contractors-warangal",
      "commercial-interior-contractors-hyderabad",
    ],
    faqs: [
      {
        q: "What commercial interior services do you offer in Karimnagar?",
        a: "We execute false ceilings, gypsum partitions, PVC and fluted panelling, electrical wiring, painting, carpentry and complete turnkey showroom/office fit-outs.",
      },
      {
        q: "Do you also take up commercial projects in Sircilla, Vemulawada and Peddapalli?",
        a: "Yes. While those towns are in neighbouring Rajanna Sircilla and Peddapalli districts, we cover them for commercial fit-out projects alongside our Karimnagar operations.",
      },
    ],
    photoIds: [24, 28, 30, 35, 38, 11],
  },
  {
    slug: "commercial-interior-contractors-khammam",
    districtName: "Khammam",
    clusterName: "Khammam",
    metaTitle: "Commercial Interior Contractors in Khammam",
    metaDescription:
      "Commercial interior execution in Khammam District: Khammam City, Wyra Road, Mamillagudem, Khanapuram, NSP Camp, Rotary Nagar, Ballepalli, Velugumatla & Sathupalli.",
    h1: "Commercial Interior Contractors in Khammam",
    tagline: "Turnkey commercial interiors, showrooms, clinics, false ceilings & office fit-outs in Khammam District",
    intro:
      "Khammam District is expanding rapidly across retail corridors like Wyra Road, Mamillagudem, Khanapuram, NSP Camp, Rotary Nagar, Ballepalli and Velugumatla, as well as commercial centres in Sathupalli, Kallur, Madhira and Wyra. RA Contractor provides structured commercial interior execution—ceilings, partitions, electrical, panelling and painting—under one accountable contract.",
    commercialFocus: [
      "Commercial showrooms & retail fit-outs along Wyra Road & Khammam City",
      "Offices, IT/commercial hubs (Velugumatla) & healthcare clinics",
      "Gypsum & grid false ceilings with integrated LED lighting",
      "Gypsum partitions, PVC & fluted wall panelling",
      "Commercial electrical wiring, lighting & professional painting",
    ],
    localities: [
      { name: "Khammam City" },
      { name: "Wyra Road" },
      { name: "Mamillagudem" },
      { name: "Khanapuram" },
      { name: "NSP Camp" },
      { name: "Rotary Nagar" },
      { name: "Ballepalli" },
      { name: "Velugumatla" },
      { name: "Sathupalli" },
      { name: "Kallur" },
      { name: "Madhira" },
      { name: "Wyra" },
    ],
    neighbouringCorridors: [
      {
        label: "Adjacent Eastern Telangana Corridor (Bhadradri Kothagudem District)",
        districtName: "Bhadradri Kothagudem",
        localities: ["Kothagudem (Bhadradri Kothagudem District)", "Yellandu (Bhadradri Kothagudem District)"],
      },
    ],
    executionNote:
      "For commercial projects in Khammam and the neighbouring Kothagudem–Yellandu industrial belt, we schedule a site inspection, issue an itemised BOQ, and manage execution end-to-end through handover.",
    relatedDistricts: [
      "commercial-interior-contractors-warangal",
      "commercial-interior-contractors-hanumakonda",
      "commercial-interior-contractors-hyderabad",
    ],
    faqs: [
      {
        q: "Do you handle commercial fit-outs along Wyra Road and in Velugumatla, Khammam?",
        a: "Yes. We execute showroom, office and clinic interiors across Khammam City, Wyra Road, Mamillagudem, Khanapuram, Rotary Nagar, Ballepalli and Velugumatla.",
      },
      {
        q: "Can you execute commercial projects in Kothagudem and Yellandu as well?",
        a: "Yes. Kothagudem and Yellandu lie in neighbouring Bhadradri Kothagudem District and are covered for commercial execution projects alongside Khammam.",
      },
    ],
    photoIds: [24, 28, 32, 35, 38, 12],
  },
];

export const getDistrict = (slug: string) => districts.find((d) => d.slug === slug);
