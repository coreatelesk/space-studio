export interface ConceptProjectMaterial {
  name: string;
  application: string;
  toneHex: string;
}

export interface ConceptProjectGalleryItem {
  id: string;
  imageSrc: string;
  caption: string;
  aspectClass: string;
}

export interface ConceptProject {
  slug: string;
  code: string;
  title: string;
  city: string;
  typology: string;
  projectType: string;
  conceptBadge: string;

  year: string;
  status: "Concept Study" | "Completed" | "Ongoing";
  featured: boolean;

  area: string;
  areaLabel: string;
  duration: string;
  spaces: string[];

  summary: string;
  narrative: string[];

  metaTitle: string;
  metaDescription: string;

  heroImage: string;
  heroAlt: string;

  materials: ConceptProjectMaterial[];
  gallery: ConceptProjectGalleryItem[];
}

/**
 * Fictional architectural and interior design concept studies.
 *
 * These are illustrative portfolio concepts, not verified client
 * commissions or completed studio projects.
 */

export const CONCEPT_PROJECTS: ConceptProject[] = [
  // --------------------------------------------------
  // PROJECT 01 — THE IVORY RESIDENCE
  // --------------------------------------------------

  {
    slug: "the-ivory-residence",
    code: "Concept 01",
    title: "The Ivory Residence",

    city: "Mumbai",
    typology: "Residential Interiors",
    projectType: "Luxury Coastal Apartment",

    conceptBadge: "Concept Project — Not Verified Client Work",

    year: "2026",
    status: "Concept Study",
    featured: true,

    area: "3,200 sq ft",
    areaLabel: "3,200 sq ft · Coastal Apartment Study",
    duration: "Illustrative 12 Months",

    spaces: [
      "Entrance Foyer",
      "Living Room",
      "Dining Area",
      "Kitchen",
      "Primary Bedroom",
      "Guest Bedrooms",
      "Private Lounge",
    ],

    summary:
      "A calm high-rise sanctuary shaped around diffused coastal light, honed stone surfaces and warm walnut joinery.",

    narrative: [
      "Conceived as a quiet refuge above Mumbai's dense coastal skyline, The Ivory Residence explores how soft chalk plaster walls and unpolished stone absorb glare while holding warmth throughout the afternoon.",

      "Circulation flows around a sculptural central island volume, separating social dining spaces from private sleeping quarters without closing off natural cross-breezes.",

      "Every threshold is resolved with flush timber portals and concealed hardware so the eye reads proportion, shadow, and material rather than visual clutter.",
    ],

    metaTitle:
      "The Ivory Residence | Luxury Residential Interior Concept",

    metaDescription:
      "Explore The Ivory Residence, a luxury residential interior concept in Mumbai featuring warm walnut joinery, honed stone, natural light and refined architectural detailing.",

    heroImage: "/webpic/projects/ivory-residence/hero.png",

    heroAlt:
      "The Ivory Residence concept study featuring warm walnut cabinetry and veined marble island.",

    materials: [
      {
        name: "Calacatta Honed Stone",
        application: "Kitchen monolith & hearth ledge",
        toneHex: "#F3F1E8",
      },
      {
        name: "Smoked European Walnut",
        application: "Full-height architectural portals & millwork",
        toneHex: "#5E432D",
      },
      {
        name: "Brushed Unlacquered Brass",
        application: "Pendant domes & recessed hardware",
        toneHex: "#9F8756",
      },
      {
        name: "Mineral Limewash",
        application: "Living envelope & ceiling planes",
        toneHex: "#D9DFD3",
      },
    ],

    gallery: [
      {
        id: "ivory-01",
        imageSrc: "/webpic/projects/ivory-residence/1.png",
        caption:
          "Threshold view framing the central stone island and walnut backdrop.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "ivory-02",
        imageSrc: "/webpic/projects/ivory-residence/2.png",
        caption:
          "Material study of veined marble reflection and warm brass lighting.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "ivory-03",
        imageSrc: "/webpic/projects/ivory-residence/3.png",
        caption:
          "Living lounge anchored by diffused coastal daylight and low-slung upholstery.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "ivory-04",
        imageSrc: "/webpic/projects/ivory-residence/4.png",
        caption:
          "Seamless timber portal connecting dining and private gallery corridors.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "ivory-05",
        imageSrc: "/webpic/projects/ivory-residence/5.png",
        caption:
          "Quiet bedroom elevation with limewash planes and recessed lighting.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "ivory-06",
        imageSrc: "/webpic/projects/ivory-residence/6.png",
        caption:
          "Bespoke vanity and honed stone monolith with unlacquered brass fixtures.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "ivory-07",
        imageSrc: "/webpic/projects/ivory-residence/7.png",
        caption:
          "Tactile ceramic vessel and afternoon shadow play across stone.",
        aspectClass: "aspect-[16/10]",
      },
    ],
  },

  // --------------------------------------------------
  // PROJECT 02 — THE EARTH HOUSE
  // --------------------------------------------------

  {
    slug: "the-earth-house",
    code: "Concept 02",
    title: "The Earth House",

    city: "Bengaluru",
    typology: "Residential Architecture & Interiors",
    projectType: "Private Courtyard Residence",

    conceptBadge: "Concept Project — Not Verified Client Work",

    year: "2026",
    status: "Concept Study",
    featured: true,

    area: "4,400 sq ft",
    areaLabel: "4,400 sq ft · Courtyard Residence Study",
    duration: "Illustrative 14 Months",

    spaces: [
      "Entrance",
      "Central Courtyard",
      "Living Room",
      "Dining Area",
      "Kitchen",
      "Primary Bedroom",
      "Guest Bedrooms",
      "Garden Veranda",
    ],

    summary:
      "An inward-looking courtyard residence pairing deep botanical greens, raw timber framing, and planted veranda thresholds.",

    narrative: [
      "Set within a tree-lined residential pocket in Bengaluru, The Earth House dissolves the boundary between indoor living rooms and shaded garden verandas.",

      "A palette of deep forest green millwork, hand-trowelled chalk walls, and oiled teak creates an earthy stillness tuned to monsoon light and dappled canopy shadows.",

      "Furniture pieces sit low to the floor in woven linen and bouclé, keeping sightlines open across the courtyard garden.",
    ],

    metaTitle:
      "The Earth House | Contemporary Courtyard Architecture Concept",

    metaDescription:
      "Discover The Earth House, a contemporary courtyard residence concept in Bengaluru exploring botanical greens, natural timber, garden verandas and connected living.",

    heroImage: "/webpic/projects/earth-house/hero.png",

    heroAlt:
      "The Earth House concept study highlighting timber joinery and soft natural daylight.",

    materials: [
      {
        name: "Botanical Lacquered Joinery",
        application: "Study shelving & dining credenza",
        toneHex: "#173F35",
      },
      {
        name: "Hand-Trowelled Chalk Plaster",
        application: "Courtyard gallery walls",
        toneHex: "#F3F1E8",
      },
      {
        name: "Quarter-Sawn Teak",
        application: "Window louvers & ceiling battens",
        toneHex: "#6C4D34",
      },
      {
        name: "Kota & River-Washed Stone",
        application: "Veranda & transition flooring",
        toneHex: "#525B55",
      },
    ],

    gallery: [
      {
        id: "earth-01",
        imageSrc: "/webpic/projects/earth-house/1.png",
        caption:
          "Daylight grazing full-height timber cabinetry and window mullions.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "earth-02",
        imageSrc: "/webpic/projects/earth-house/2.png",
        caption:
          "Sculptural artisanal vessel anchoring the central gathering surface.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "earth-03",
        imageSrc: "/webpic/projects/earth-house/3.png",
        caption:
          "Framed axial corridor connecting kitchen and courtyard living.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "earth-04",
        imageSrc: "/webpic/projects/earth-house/4.png",
        caption:
          "Botanical green millwork balanced against hand-trowelled chalk plaster.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "earth-05",
        imageSrc: "/webpic/projects/earth-house/5.png",
        caption:
          "Shaded veranda threshold opening onto planted courtyard greenery.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "earth-06",
        imageSrc: "/webpic/projects/earth-house/6.png",
        caption:
          "Quarter-sawn teak louvers filtering late-afternoon canopy light.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "earth-07",
        imageSrc: "/webpic/projects/earth-house/7.png",
        caption:
          "Quiet courtyard suite grounded in river-washed stone and woven linen.",
        aspectClass: "aspect-[16/10]",
      },
    ],
  },

  // --------------------------------------------------
  // PROJECT 03 — THE URBAN RETREAT
  // --------------------------------------------------

  {
    slug: "the-urban-retreat",
    code: "Concept 03",
    title: "The Urban Retreat",

    city: "Pune",
    typology: "Interior Styling & Compact Sanctuary",
    projectType: "Contemporary City Residence",

    conceptBadge: "Concept Project — Not Verified Client Work",

    year: "2025",
    status: "Concept Study",
    featured: true,

    area: "2,150 sq ft",
    areaLabel: "2,150 sq ft · Elevated City Sanctuary Study",
    duration: "Illustrative 9 Months",

    spaces: [
      "Entrance Foyer",
      "Living Room",
      "Dining Area",
      "Kitchen",
      "Primary Bedroom",
      "Guest Bedroom",
      "Reading Corner",
    ],

    summary:
      "A restorative city residence balancing acoustic calm, sculptural ceramic objects, and tailored modular joinery.",

    narrative: [
      "Designed as an antidote to urban pace, The Urban Retreat focuses on quiet sensory details: soft linen drapery, matte stone counters, and warm indirect illumination.",

      "Custom storage walls conceal daily utility behind seamless timber elevations, allowing a restrained collection of handcrafted ceramics and botanical stems to breathe.",

      "Evening lighting transitions from crisp task washes to low-glare ambient pools across textured surfaces.",
    ],

    metaTitle:
      "The Urban Retreat | Contemporary Residential Interior Concept",

    metaDescription:
      "Explore The Urban Retreat, a contemporary residential interior concept in Pune featuring warm walnut, travertine, soft linen, integrated storage and layered lighting.",

    heroImage: "/webpic/projects/urban-retreat/hero.png",

    heroAlt:
      "The Urban Retreat concept study featuring sculpted ceramic forms and warm wood millwork.",

    materials: [
      {
        name: "Raw Travertine & Chalk",
        application: "Bespoke console & tabletops",
        toneHex: "#F3F1E8",
      },
      {
        name: "Sage Woven Linen",
        application: "Acoustic drapery & lounge seating",
        toneHex: "#D9DFD3",
      },
      {
        name: "Warm Walnut Veneer",
        application: "Concealed storage wall system",
        toneHex: "#624732",
      },
      {
        name: "Matte Charcoal Steel",
        application: "Minimal architectural reveals",
        toneHex: "#242A26",
      },
    ],

    gallery: [
      {
        id: "retreat-01",
        imageSrc: "/webpic/projects/urban-retreat/1.png",
        caption:
          "Foreground object styling against warm architectural timber.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "retreat-02",
        imageSrc: "/webpic/projects/urban-retreat/2.png",
        caption:
          "Balanced symmetry of pendant lighting and stone island.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "retreat-03",
        imageSrc: "/webpic/projects/urban-retreat/3.png",
        caption:
          "Side elevation capturing sunlit window frames and greenery.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "retreat-04",
        imageSrc: "/webpic/projects/urban-retreat/4.png",
        caption:
          "Concealed walnut storage wall keeping the reading corner calm.",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "retreat-05",
        imageSrc: "/webpic/projects/urban-retreat/5.png",
        caption:
          "Acoustic linen drapery softening urban daylight.",
        aspectClass: "aspect-[16/10]",
      },
      {
        id: "retreat-06",
        imageSrc: "/webpic/projects/urban-retreat/6.png",
        caption:
          "Low-glare evening illumination across travertine and matte steel.",
        aspectClass: "aspect-[16/10]",
      },
    ],
  },
];

// --------------------------------------------------
// PROJECT DATA HELPERS
// --------------------------------------------------

export function getConceptProjectBySlug(
  slug: string,
): ConceptProject | undefined {
  return CONCEPT_PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedConceptProjects(): ConceptProject[] {
  return CONCEPT_PROJECTS.filter((project) => project.featured);
}

export function getAllConceptProjectSlugs(): string[] {
  return CONCEPT_PROJECTS.map((project) => project.slug);
}
