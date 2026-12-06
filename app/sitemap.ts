import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://etekaf.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/register", "/events", "/about", "/contact"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/register" ? "daily" : "monthly",
    priority: path === "" ? 1 : path === "/register" ? 0.9 : 0.6,
  }));
}
