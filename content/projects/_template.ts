// ═════════════════════════════════════════════════════════════
//  COPY-ME TEMPLATE — this file is NOT shown on the site.
//
//  To add a new project:
//    1. Copy this file → content/projects/<your-slug>.ts  (e.g. food-delivery-app.ts)
//    2. Replace the example values below; delete any optional parts you don't need
//    3. Register it in content/projects/index.ts:
//         import foodDeliveryApp from "./food-delivery-app";
//         …and add `foodDeliveryApp,` to the list where it should appear
//    4. Put its images in  public/projects/<your-slug>/
//    5. Optional: `npm run og` to create its social-share card
// ═════════════════════════════════════════════════════════════
import type { Project } from "./types";

export default {
    // ── Required ─────────────────────────────────────────────

    slug: "project-name", // page URL → /work/project-name (same as the file name)
    title: "Project Name",
    category: "UI/UX Design", // small label on the card + page
    summary: "One or two sentences: what it is and why it matters. Also used as the Google description.",
    listing: "home", // "home" = Selected Works · "vault" = UI Vault · "hidden" = page only, not listed

    // Card image + the big "The Reveal" image on the project page
    cover: { src: "/projects/project-name/cover.webp", alt: "Describe what's in the image" },

    // "Project Insight" — one string per paragraph
    story: [
        "Paragraph one — the challenge.",
        "Paragraph two — what you did and why.",
        "Paragraph three — the result.",
    ],

    // ── Optional — delete any line/block you don't need ──────

    year: "2026", // shown on UI Vault cards
    // draft: true,   // uncomment to keep it off the live site while you work on it (visible in `npm run dev`)

    // thumbnail: { src: "/projects/project-name/card.webp", alt: "…" }, // different image for the card only

    // Main button. Leave href "" to show "View Live — coming soon" instead
    link: { href: "https://example.com", label: "View Live" }, // or "View Prototype", "View Case Study"…

    // Quick-facts strip under the title (any subset)
    facts: {
        role: "Lead UI/UX Designer",
        timeline: "6 weeks · 2026",
        team: "2 developers, 1 PM",
        tools: ["Figma", "Next.js"],
    },

    // "The Results" — 2 to 4 works best
    results: [
        { value: "40%", label: "faster onboarding" },
        { value: "3×", label: "more sign-ups" },
    ],

    // Extra content after the story, shown in this order. Mix, repeat, reorder freely.
    sections: [
        // Image beside text (imageSide: "left" | "right")
        {
            type: "split",
            image: { src: "/projects/project-name/problem.webp", alt: "…", caption: "Optional handwritten caption" },
            heading: "The problem",
            body: ["First paragraph.", "Second paragraph."],
            imageSide: "left",
        },

        // One big image, never cropped — good for long website screenshots (size: "full" | "wide" | "medium")
        { type: "image", image: { src: "/projects/project-name/final.webp", alt: "…", caption: "Final design" }, size: "full" },

        // Heading + paragraphs
        { type: "text", heading: "Process", body: ["What you explored, tested, and decided."] },

        // 2–3 images in a row (cropped to 4:3)
        {
            type: "gallery",
            columns: 3,
            images: [
                { src: "/projects/project-name/screen-1.webp", alt: "…" },
                { src: "/projects/project-name/screen-2.webp", alt: "…" },
                { src: "/projects/project-name/screen-3.webp", alt: "…" },
            ],
        },

        // Testimonial or key insight on a sticky note
        { type: "quote", text: "What the client or users said.", by: "Name, Company" },

        // .mp4 in /public — autoplay: true = silent loop (great for prototype recordings)
        { type: "video", src: "/projects/project-name/demo.mp4", caption: "Prototype walkthrough", autoplay: true },

        // Figma prototype or YouTube — use the *embed* URL (Figma: Share → Embed)
        { type: "embed", url: "https://www.figma.com/embed?embed_host=share&url=…", title: "Figma prototype", aspect: "16/9" },
    ],
} satisfies Project;
