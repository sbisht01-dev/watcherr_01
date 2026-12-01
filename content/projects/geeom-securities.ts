import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "geeom-securities",
    title: "GEEOM Securities",
    category: "Web Design & Frontend Development",
    summary: "A high-vibrancy fintech platform bridging the gap between legacy wealth management and modern digital efficiency.",
    listing: "home",

    cover: { src: "/Projects/geeom.webp", alt: "GEEOM Securities homepage — “Your Financial Future Starts Here” hero with key stats" },
    link: { href: "https://geeom.vercel.app/", label: "View Live" },

    story: [
        "The challenge was to modernize a 30-year-old financial legacy without losing the 'Trust' factor. I developed a design system that uses high-contrast typography and a vibrant color palette to make wealth management feel accessible to a new generation of investors.",
        "I focused heavily on interactive utility by designing a custom SIP calculator. The goal was to translate complex CAGR mathematics into an effortless visual experience, allowing users to see their financial future through real-time reactive cards and sliders.",
        "The site’s architecture is built on a clean 12-column grid. A standout feature is the 'GEEOM Philosophy' section, where I used vertical typography and structured layouts to create a rhythmic, 'Studio' feel that differentiates the brand from standard corporate competitors.",
    ],
} satisfies Project;
