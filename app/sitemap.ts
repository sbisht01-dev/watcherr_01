import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
        // Listed, published projects only (drafts and hidden pages stay out of search)
        ...projects
            .filter((p) => !p.draft && p.listing !== "hidden")
            .map((p) => ({
                url: absoluteUrl(`/work/${p.slug}`),
                lastModified,
                changeFrequency: "yearly" as const,
                priority: p.listing === "home" ? 0.8 : 0.6,
            })),
        { url: absoluteUrl("/archive"), lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: absoluteUrl("/archive/design"), lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: absoluteUrl("/archive/photography"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    ];
}
