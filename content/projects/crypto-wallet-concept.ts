import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "crypto-wallet-concept",
    title: "Crypto Wallet",
    category: "Mobile Design",
    year: "2025",
    summary: "A mobile-first approach to digital asset management focusing on security through visual trust.",
    listing: "vault",

    // Stock photo — swap for your real wallet screens when ready
    cover: { src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000", alt: "Abstract 3D render of glowing blue connected blocks" },
    link: { href: "", label: "View Concept" },

    story: [
        "Crypto interfaces are notoriously complex. For this vault entry, I focused on 'The Onboarding Loop'—making the seed phrase backup process feel less like a chore and more like a high-security ceremony.",
        "The UI uses a dark-brutalist theme, utilizing high-contrast typography (Inter and Bricolage) to make transaction data readable at a glance. I used a 4px grid to ensure every element was mathematically aligned.",
        "I integrated custom 3D coin renders created in Blender to give the portfolio view a premium, tangible feel. The result is a wallet that feels like a physical bank vault in your pocket.",
    ],
} satisfies Project;
