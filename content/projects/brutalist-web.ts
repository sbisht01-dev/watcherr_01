import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "brutalist-web",
    title: "Brutalist Web",
    category: "Web Concept",
    year: "2023",
    summary: "Breaking the 'boring' web layout rules with oversized type and raw layouts.",
    listing: "vault",

    // Stock photo — swap for your real layouts when ready
    cover: { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000", alt: "Retro computer and game consoles under pink and blue neon light" },
    link: { href: "", label: "View Layout" },

    story: [
        "This project is a rebellion against standard 'corporate' layouts. I experimented with extreme typography scales and raw, unpolished borders to create a 'Director's Cut' web experience.",
        "The design relies heavily on horizontal scrolling and fixed background images to create a layered parallax effect. I utilized Framer Motion to stagger the appearance of each section, making the raw layout feel intentional and smooth.",
        "By removing all unnecessary gradients and shadows, the focus remains purely on content and structure—a true study in 'Information Architecture' over 'Decoration'.",
    ],
} satisfies Project;
