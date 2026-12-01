import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "source");
const OUT_DIR = path.join(ROOT, "public", "images");

const ASSETS = [
  {
    src: "01_homepage_hero_volunteer_meal_handoff.png",
    slug: "01-hero-volunteer",
    isHero: true,
  },
  {
    src: "05_wedding_surplus_food_packing.png",
    slug: "05-wedding-packing",
  },
  {
    src: "10_elderly_home_community_meal.png",
    slug: "10-elderly-home",
  },
  {
    src: "16_hyderabad_bus_stand_meal_distribution.png",
    slug: "16-bus-stand",
  },
  {
    src: "18_railway_platform_food_distribution.png",
    slug: "18-railway-platform",
  },
  {
    src: "20_footpath_elderly_man_before_meal.png",
    slug: "20-footpath-before",
  },
  {
    src: "21_footpath_elderly_man_receiving_meal.png",
    slug: "21-footpath-after",
  },
];

const WIDTHS = [640, 1024, 1600, 2400];

async function buildAsset(entry) {
  const inputPath = path.join(SOURCE_DIR, entry.src);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing source PNG: ${inputPath}`);
  }

  const meta = await sharp(inputPath).metadata();
  const results = [];

  for (const width of WIDTHS) {
    const pipeline = sharp(inputPath).resize({
      width,
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    });

    const webpQuality = entry.isHero && width >= 1600 ? 78 : 82;
    const avifQuality = entry.isHero && width >= 1600 ? 55 : 58;

    const webpPath = path.join(OUT_DIR, `${entry.slug}-${width}.webp`);
    const avifPath = path.join(OUT_DIR, `${entry.slug}-${width}.avif`);

    await pipeline.clone().webp({ quality: webpQuality, effort: 6 }).toFile(webpPath);
    await pipeline.clone().avif({ quality: avifQuality, effort: 5 }).toFile(avifPath);

    const webpBytes = fs.statSync(webpPath).size;
    const avifBytes = fs.statSync(avifPath).size;
    results.push({ width, webpKB: Math.round(webpBytes / 1024), avifKB: Math.round(avifBytes / 1024) });
  }

  if (entry.isHero) {
    const ogPath = path.join(OUT_DIR, "og-hero.jpg");
    await sharp(inputPath)
      .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(ogPath);
    const ogKB = Math.round(fs.statSync(ogPath).size / 1024);
    results.push({ width: "og-1200", jpegKB: ogKB });
  }

  return { slug: entry.slug, naturalWidth: meta.width, naturalHeight: meta.height, results };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const summary = [];
  for (const entry of ASSETS) {
    summary.push(await buildAsset(entry));
  }
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
