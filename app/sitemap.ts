import type { MetadataRoute } from "next";

import { GUIDES } from "@/lib/content/guides";
import { SITE_URL } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/guides", "/about", "/privacy", "/terms", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, priority: p === "" ? 1 : p === "/guides" ? 0.8 : 0.5 })),
    ...TOOLS.map((t) => ({ url: `${SITE_URL}/${t.slug}`, lastModified: now, priority: 0.8 })),
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: new Date(g.updated), priority: 0.7 })),
  ];
}
