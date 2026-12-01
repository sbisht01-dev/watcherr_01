import type { Project } from "./types";

// Optional extras you can add here any time (facts, results, sections): see _template.ts

export default {
    slug: "ecommerce-web",
    title: "E-Commerce Web",
    category: "Web Development",
    summary: "An end-to-end e-commerce solution with a focus on administrative efficiency and conversion.",
    listing: "home",

    // Stock photo — swap for your real storefront / admin screens when ready
    cover: { src: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070", alt: "Green t-shirts hanging on wooden hangers" },
    // TODO: was the placeholder "https://your-ecommerce-site.com" — paste the real URL
    link: { href: "", label: "View Live" },

    story: [
        "Designing an e-commerce platform isn't just about the storefront; it's about the Admin Panel. I designed a dual-interface system where the buyer gets a minimalist shop and the seller gets a powerful data-tracking suite.",
        "The UI was designed in Figma with a focus on product photography. I used a 'borderless' layout to let the products breathe, while the backend was built with React to handle complex state management for the cart and inventory.",
        "For the final polish, I implemented 'Lottie' animations for the checkout process to reduce 'cart abandonment.' These small motion cues guide the user through payment steps, making a complex process feel effortless.",
    ],
} satisfies Project;
