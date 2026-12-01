import type { MetadataRoute } from "next";
import { projectSlugs } from "@/constants/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
        ...projectSlugs.map((slug) => ({
            url: absoluteUrl(`/work/${slug}`),
            lastModified,
            changeFrequency: "yearly" as const,
            priority: 0.8,
        })),
        { url: absoluteUrl("/archive"), lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: absoluteUrl("/archive/design"), lastModified, changeFrequency: "monthly", priority: 0.6 },
        { url: absoluteUrl("/archive/photography"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    ];
}
