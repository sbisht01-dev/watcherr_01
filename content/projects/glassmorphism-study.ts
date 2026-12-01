import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "glassmorphism-study",
    title: "Glass UI Study",
    category: "Interface Exploration",
    year: "2024",
    summary: "Exploring the limits of transparency, blur, and lighting in modern interface design.",
    listing: "vault",

    // TODO: the old image (unsplash photo-1613909209472-7b0b23c15abc) was removed from Unsplash — add your own
    cover: { src: "", alt: "" },
    link: { href: "", label: "View Case" },

    story: [
        "This was a technical exploration into 'The Frosted Look'. I wanted to see how far backdrop-filters could be pushed without sacrificing accessibility or performance in a browser environment.",
        "Using Figma's advanced layer styles, I developed a system where contrast is maintained through subtle inner borders rather than heavy drop shadows. This creates a much 'cleaner' glass effect that feels like physical hardware.",
        "I eventually translated these styles into Tailwind CSS, creating a custom utility class library for high-end SaaS applications that need a futuristic, layered aesthetic.",
    ],
} satisfies Project;
