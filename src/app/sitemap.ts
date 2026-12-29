import type { MetadataRoute } from "next";
import { publicPaths, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map(path => ({ url: SITE_URL + path }));
}
