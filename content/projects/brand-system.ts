import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "brand-system",
    title: "Brand System",
    category: "Design System",
    summary: "A minimal visual identity and design system for a modern tech infrastructure startup.",
    listing: "home",

    // TODO: the old image (unsplash photo-1586717791821-3f44a563eb4c) was removed from Unsplash — add your own
    cover: { src: "", alt: "" },
    // TODO: was the placeholder "https://your-behance-link.com" — paste your real Behance link
    link: { href: "", label: "View Live" },

    story: [
        "This project was an exercise in pure minimalism. The brand needed to communicate 'stability' and 'scalability' to enterprise clients. I started with a geometric grid in Illustrator to find the mathematical balance for the glyph.",
        "Beyond the logo, I developed a Design System that bridges the gap between marketing and product. I defined a color palette inspired by industrial brutalism—using deep blacks, pure whites, and a high-energy 'International Red' as the primary accent.",
        "I also created 3D brand symbols in Blender to be used as hero backgrounds. By rendering these with soft studio lighting, the brand gained a level of sophistication that traditional 2D graphics couldn't achieve.",
    ],
} satisfies Project;
