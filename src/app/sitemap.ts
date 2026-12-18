import { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticPages = [
    "",
    "/calculators",
    "/calculators/electricity-cost",
    "/calculators/appliance-energy",
    "/calculators/kwh-to-cost",
    "/calculators/monthly-bill",
    "/calculators/air-conditioner",
    "/calculators/heating-cost",
    "/calculators/washing-machine",
    "/calculators/refrigerator",
    "/calculators/dishwasher",
    "/calculators/electric-oven",
    "/calculators/television",
    "/calculators/gaming-pc",
    "/calculators/water-heater",
    "/calculators/ev-charging",
    "/calculators/phone-charging",
    "/calculators/air-fryer",
    "/calculators/microwave",
    "/calculators/clothes-dryer",
    "/calculators/dehumidifier",
    "/calculators/electric-kettle",
    "/calculators/ceiling-fan",
    "/calculators/hair-dryer",
    "/calculators/laptop",
    "/calculators/electric-blanket",
    "/calculators/energy-savings",
    "/calculators/price-comparison",
    "/guides",
    "/energy-saving",
    "/about",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-of-use",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const guidePages = guides.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...guidePages];
}