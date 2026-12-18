import type { MetadataRoute } from "next";
import { siteUrl } from "@/services/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shop", "/experience"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
