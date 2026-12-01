import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "chirpy",
    title: "Chirpy AI",
    category: "UI/UX Redesign - Conceptual",
    summary: "A specialized AI chat agent designed to bridge the knowledge gap between pet owners, nature enthusiasts, and the animal kingdom.",
    listing: "home",

    // Stock photo — swap for your real Chirpy screens when ready
    cover: { src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070", alt: "Smartphone home screen with app icons" },
    // TODO: was the placeholder "https://your-figma-proto-link.com" — paste your real prototype link
    link: { href: "", label: "View Prototype" },

    story: [
        "Most AI assistants are generalists, but Chirpy was designed with a specific niche: the animal kingdom. Whether a user is curious about a bird in their backyard, an insect on a leaf, or a sudden change in their pet's behavior, Chirpy provides instant, expert-level insights through a conversational interface.",
        "The design challenge was to make a tech-heavy AI feel 'organic.' I achieved this by using a fluid, line-art logo and a rounded design system that mimics the soft curves found in nature. By utilizing a 'Midnight and Ice' color palette, I balanced the reliability of a professional tool with the approachability of a friendly companion.",
        "I focused heavily on the Chat UX, ensuring that long-form information about species or health tips is broken down into digestible, scannable cards. The end result is a mobile application that doesn't just answer questions, but encourages users to observe and connect more deeply with the living world around them.",
    ],
} satisfies Project;
