import type { Metadata } from "next";
import { site } from "./site";

type OgImage = { url: string; alt: string; width: number; height: number };

/** Static social card rendered by `npm run og` (see scripts/generate-og.mts). */
export const defaultOgImage: OgImage = {
    url: "/og/default.png",
    alt: `${site.name} — ${site.jobTitle} in Ghaziabad, India`,
    width: 1200,
    height: 630,
};

interface PageMeta {
    /** Page title (the layout template appends " — Saurabh Bisht"). Omit for the home page. */
    title?: string;
    description?: string;
    path: string;
    image?: OgImage;
    type?: "website" | "article";
}

/**
 * Complete per-page metadata. Next.js shallow-merges `openGraph`/`twitter`
 * between layout and page, so each page must provide the whole object.
 */
export function pageMetadata({ title, description = site.description, path, image = defaultOgImage, type = "website" }: PageMeta): Metadata {
    const fullTitle = title ? `${title} — ${site.name}` : site.title;
    return {
        ...(title ? { title } : null),
        description,
        alternates: { canonical: path },
        openGraph: {
            type,
            locale: "en_IN",
            siteName: `${site.name} — Portfolio`,
            url: path,
            title: fullTitle,
            description,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [{ url: image.url, alt: image.alt }],
        },
    };
}
