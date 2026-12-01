export type LandingImageSection =
  | "hero-main"
  | "hero-secondary"
  | "story-step1"
  | "story-step2-bg"
  | "story-step3"
  | "mosaic"
  | "compare-before"
  | "compare-after"
  | "join-donor"
  | "join-receiver"
  | "join-volunteer"
  | "cta-bg";

export type CaptionKey =
  | "mosaicBusStand"
  | "mosaicRailway"
  | "mosaicElderly"
  | "mosaicFootpath";

export interface LandingImageAsset {
  id: string;
  slug: string;
  sourceFile: string;
  width: number;
  height: number;
  alt: string;
  focalPoint: string;
  sectionFocalPoints?: Partial<Record<LandingImageSection, string>>;
  captionKey?: CaptionKey;
  sections: LandingImageSection[];
}

export const IMAGE_WIDTHS = [640, 1024, 1600, 2400] as const;

export const LANDING_IMAGES: LandingImageAsset[] = [
  {
    id: "01-hero-volunteer",
    slug: "01-hero-volunteer",
    sourceFile: "01_homepage_hero_volunteer_meal_handoff.png",
    width: 1672,
    height: 941,
    alt: "A smiling young Annadaan volunteer in a green t-shirt crouching beside a green crate of sealed meal trays on a golden sunlit Hyderabad street near Charminar, handing a hot meal with both hands to a beaming older man wearing a plaid shoulder cloth",
    focalPoint: "50% 24%",
    sectionFocalPoints: {
      "hero-main": "46% 24%",
      "join-volunteer": "28% 20%",
    },
    sections: ["hero-main", "join-volunteer"],
  },
  {
    id: "05-wedding-packing",
    slug: "05-wedding-packing",
    sourceFile: "05_wedding_surplus_food_packing.png",
    width: 1672,
    height: 941,
    alt: "Inside a marigold-lit wedding reception hall, a uniformed chef with a hairnet and gloves scoops aromatic biryani from a wide cooking handi into foil trays while an Annadaan volunteer in a green shirt seals and stacks fresh containers",
    focalPoint: "52% 20%",
    sectionFocalPoints: {
      "hero-secondary": "50% 22%",
      "story-step1": "50% 22%",
      "story-step2-bg": "55% 24%",
      "join-donor": "48% 20%",
    },
    sections: ["hero-secondary", "story-step1", "story-step2-bg", "join-donor"],
  },
  {
    id: "10-elderly-home",
    slug: "10-elderly-home",
    sourceFile: "10_elderly_home_community_meal.png",
    width: 1672,
    height: 941,
    alt: "Three smiling Annadaan volunteers in forest-green t-shirts serve hot rice and vegetable curry from stainless-steel vessels into steel plates for laughing elderly women in colorful saris and an elderly man at a bright community dining table",
    focalPoint: "50% 24%",
    sectionFocalPoints: {
      "hero-secondary": "46% 24%",
      mosaic: "48% 24%",
      "join-receiver": "48% 24%",
    },
    captionKey: "mosaicElderly",
    sections: ["hero-secondary", "mosaic", "join-receiver"],
  },
  {
    id: "16-bus-stand",
    slug: "16-bus-stand",
    sourceFile: "16_hyderabad_bus_stand_meal_distribution.png",
    width: 1672,
    height: 941,
    alt: "At sunset outside a Hyderabad bus stand decorated with orange marigold garlands, gloved volunteers serve steaming meals on steel plates from a green food cart to seated elders and families while city buses wait behind them",
    focalPoint: "44% 26%",
    sectionFocalPoints: {
      "story-step3": "45% 28%",
      mosaic: "42% 24%",
    },
    captionKey: "mosaicBusStand",
    sections: ["story-step3", "mosaic"],
  },
  {
    id: "18-railway-platform",
    slug: "18-railway-platform",
    sourceFile: "18_railway_platform_food_distribution.png",
    width: 1672,
    height: 941,
    alt: "Beside a parked passenger train at golden hour on an Indian railway platform, volunteers in dark green shirts ladle hot meals from large steel vessels and hand packed food boxes to seated elders and smiling travellers",
    focalPoint: "46% 32%",
    sectionFocalPoints: {
      "story-step3": "48% 34%",
      mosaic: "46% 34%",
      "cta-bg": "45% 35%",
    },
    captionKey: "mosaicRailway",
    sections: ["story-step3", "mosaic", "cta-bg"],
  },
  {
    id: "20-footpath-before",
    slug: "20-footpath-before",
    sourceFile: "20_footpath_elderly_man_before_meal.png",
    width: 1122,
    height: 1402,
    alt: "At dusk beside a closed metal shop shutter on an evening city footpath with traffic taillights blurred behind, an older grey-haired bearded man sits beside his rolled cloth bedding holding an empty stainless-steel bowl in both hands",
    focalPoint: "50% 24%",
    sections: ["compare-before"],
  },
  {
    id: "21-footpath-after",
    slug: "21-footpath-after",
    sourceFile: "21_footpath_elderly_man_receiving_meal.png",
    width: 1122,
    height: 1402,
    alt: "Seated in the same evening spot beside the closed shop shutter, the elderly man smiles warmly at two crouching Annadaan volunteers who rest a gentle hand on his shoulder while presenting a steaming plate of rice, dal, curry, and chapati",
    focalPoint: "50% 24%",
    sectionFocalPoints: {
      "compare-after": "50% 24%",
      mosaic: "52% 24%",
    },
    captionKey: "mosaicFootpath",
    sections: ["compare-after", "mosaic"],
  },
];

// Mosaic visual ordering prioritizes 16 (Bus stands), 18 (Railway platforms), 10 (Elderly homes), 21 (Street footpaths),
// while automatically including any new images tagged with "mosaic" added later.
const MOSAIC_PRIORITY: Record<string, number> = {
  "16-bus-stand": 0,
  "18-railway-platform": 1,
  "10-elderly-home": 2,
  "21-footpath-after": 3,
};

export function getImagesForSection(section: LandingImageSection): LandingImageAsset[] {
  const filtered = LANDING_IMAGES.filter((img) => img.sections.includes(section));
  if (section !== "mosaic") return filtered;
  return [...filtered].sort(
    (a, b) => (MOSAIC_PRIORITY[a.id] ?? 99) - (MOSAIC_PRIORITY[b.id] ?? 99)
  );
}

export function getImageById(id: string): LandingImageAsset {
  const found = LANDING_IMAGES.find((img) => img.id === id);
  if (!found) {
    throw new Error(`Image asset not found in LANDING_IMAGES: ${id}`);
  }
  return found;
}

export function buildSrcSet(slug: string, format: "avif" | "webp"): string {
  return IMAGE_WIDTHS.map((w) => `/images/${slug}-${w}.${format} ${w}w`).join(", ");
}

export function resolveFocalPoint(
  asset: LandingImageAsset,
  section?: LandingImageSection
): string {
  if (section && asset.sectionFocalPoints?.[section]) {
    return asset.sectionFocalPoints[section]!;
  }
  return asset.focalPoint;
}
