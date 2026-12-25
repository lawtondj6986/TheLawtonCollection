import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { allPlaces } from "@/content/places";
import { getListings } from "@/lib/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/cape-cod",
    "/south-shore",
    "/collection",
    "/home-value",
    "/how-it-works",
    "/tools",
    "/start",
    "/checklists",
    "/glossary",
    "/fine-homes",
    "/contact",
    "/market-report",
    "/privacy",
    "/accessibility",
    ...allPlaces.map((place) => place.path),
    ...getListings()
      .filter((listing) => !listing.sample)
      .map((listing) => `/collection/${listing.slug}`),
  ];
  const lastModified = new Date();
  const priority = (path: string) => (path === "/" ? 1 : /^\/(cape-cod|south-shore)/.test(path) ? 0.9 : path === "/privacy" ? 0.2 : 0.7);
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified, changeFrequency: "monthly" as const, priority: priority(path) }));
}
