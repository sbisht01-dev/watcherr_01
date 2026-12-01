// The shape of one project. See _template.ts for a filled-in, commented example to copy.
//
// Optional fields can be left out entirely — anything missing or empty ("" / [])
// is simply not shown, so you can add more content to a project whenever you're ready.

export interface ProjectImage {
    /** "/projects/my-slug/cover.webp" (file in /public) or a full https:// URL */
    src: string;
    /** Describe the image for screen readers + Google Images */
    alt: string;
    caption?: string;
}

export type ProjectBlock =
    /** Heading + paragraphs */
    | { type: "text"; heading?: string; body: string | string[] }
    /** One big image, shown uncropped (great for long screenshots). size: "full" (default) | "wide" | "medium" */
    | { type: "image"; image: ProjectImage; size?: "full" | "wide" | "medium" }
    /** 2 or 3 images side by side (cropped to a tidy 4:3 — use "image" blocks for full screens) */
    | { type: "gallery"; images: ProjectImage[]; columns?: 2 | 3 }
    /** Image beside text */
    | { type: "split"; image: ProjectImage; heading?: string; body: string | string[]; imageSide?: "left" | "right" }
    /** Testimonial or key insight on a sticky note */
    | { type: "quote"; text: string; by?: string }
    /** .mp4 in /public — e.g. a prototype screen recording */
    | { type: "video"; src: string; poster?: string; caption?: string; autoplay?: boolean }
    /** Figma prototype / YouTube embed URL */
    | { type: "embed"; url: string; title: string; aspect?: "16/9" | "4/3" | "1/1" | "9/16" };

export interface Project {
    /** URL: /work/<slug>. Use lowercase-with-dashes and name the file the same. */
    slug: string;
    title: string;
    /** Short label, e.g. "Web Design & Frontend Development" */
    category: string;
    /** Shown on UI Vault cards */
    year?: string;
    /** One or two sentences — card text, page intro and Google description */
    summary: string;
    /** Where the card appears: home "Selected Works", the UI Vault, or nowhere (page still exists) */
    listing: "home" | "vault" | "hidden";
    /** true = only visible in `npm run dev`; not built for the live site */
    draft?: boolean;
    /** Card image + the big "The Reveal" image */
    cover: ProjectImage;
    /** Optional different image for the card only */
    thumbnail?: ProjectImage;
    /** Main button. Leave href "" to show "<label> — coming soon" */
    link?: { href: string; label: string };
    /** Quick facts strip under the title */
    facts?: { role?: string; timeline?: string; team?: string; tools?: string[] };
    /** "Project Insight" — the main story, one string per paragraph */
    story: string[];
    /** Outcomes, e.g. { value: "40%", label: "faster onboarding" } */
    results?: { value: string; label: string }[];
    /** Extra content below the story, in order. Mix and match any block types. */
    sections?: ProjectBlock[];
}
