// Project content. Moved here verbatim from app/work/[id]/page.tsx, components/workgrid.tsx
// and app/archive/design/page.tsx so pages can be statically generated with per-project SEO.

export interface ProjectDetail {
    title: string;
    category?: string;
    cta: string;
    excerpt: string;
    liveLink: string;
    fullStory: string[];
    mainImg: string;
}

export const projectsData: Record<string, ProjectDetail> = {
    // --- MAIN FEATURED WORKS ---
    "geeom-securities": {
        title: "GEEOM Securities",
        cta: "View Live",
        excerpt: "A high-vibrancy fintech platform bridging the gap between legacy wealth management and modern digital efficiency.",
        liveLink: "https://geeom.vercel.app/",
        fullStory: [
            "The challenge was to modernize a 30-year-old financial legacy without losing the 'Trust' factor. I developed a design system that uses high-contrast typography and a vibrant color palette to make wealth management feel accessible to a new generation of investors.",
            "I focused heavily on interactive utility by designing a custom SIP calculator. The goal was to translate complex CAGR mathematics into an effortless visual experience, allowing users to see their financial future through real-time reactive cards and sliders.",
            "The site’s architecture is built on a clean 12-column grid. A standout feature is the 'GEEOM Philosophy' section, where I used vertical typography and structured layouts to create a rhythmic, 'Studio' feel that differentiates the brand from standard corporate competitors."
        ],
        mainImg: "/Projects/geeom.webp",
    },
    "chirpy": {
        title: "Chirpy AI",
        cta: "View Prototype",
        excerpt: "A specialized AI chat agent designed to bridge the knowledge gap between pet owners, nature enthusiasts, and the animal kingdom.",
        liveLink: "https://your-figma-proto-link.com",
        fullStory: [
            "Most AI assistants are generalists, but Chirpy was designed with a specific niche: the animal kingdom. Whether a user is curious about a bird in their backyard, an insect on a leaf, or a sudden change in their pet's behavior, Chirpy provides instant, expert-level insights through a conversational interface.",
            "The design challenge was to make a tech-heavy AI feel 'organic.' I achieved this by using a fluid, line-art logo and a rounded design system that mimics the soft curves found in nature. By utilizing a 'Midnight and Ice' color palette, I balanced the reliability of a professional tool with the approachability of a friendly companion.",
            "I focused heavily on the Chat UX, ensuring that long-form information about species or health tips is broken down into digestible, scannable cards. The end result is a mobile application that doesn't just answer questions, but encourages users to observe and connect more deeply with the living world around them."
        ],
        mainImg: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070",
    },
    "brand-system": {
        title: "Brand System",
        cta: "View Live",
        excerpt: "A minimal visual identity and design system for a modern tech infrastructure startup.",
        liveLink: "https://your-behance-link.com",
        fullStory: [
            "This project was an exercise in pure minimalism. The brand needed to communicate 'stability' and 'scalability' to enterprise clients. I started with a geometric grid in Illustrator to find the mathematical balance for the glyph.",
            "Beyond the logo, I developed a Design System that bridges the gap between marketing and product. I defined a color palette inspired by industrial brutalism—using deep blacks, pure whites, and a high-energy 'International Red' as the primary accent.",
            "I also created 3D brand symbols in Blender to be used as hero backgrounds. By rendering these with soft studio lighting, the brand gained a level of sophistication that traditional 2D graphics couldn't achieve."
        ],
        mainImg: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070",
    },
    "ecommerce-web": {
        title: "E-Commerce Web",
        cta: "View Live",
        excerpt: "An end-to-end e-commerce solution with a focus on administrative efficiency and conversion.",
        liveLink: "https://your-ecommerce-site.com",
        fullStory: [
            "Designing an e-commerce platform isn't just about the storefront; it's about the Admin Panel. I designed a dual-interface system where the buyer gets a minimalist shop and the seller gets a powerful data-tracking suite.",
            "The UI was designed in Figma with a focus on product photography. I used a 'borderless' layout to let the products breathe, while the backend was built with React to handle complex state management for the cart and inventory.",
            "For the final polish, I implemented 'Lottie' animations for the checkout process to reduce 'cart abandonment.' These small motion cues guide the user through payment steps, making a complex process feel effortless."
        ],
        mainImg: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070",
    },

    // --- UI VAULT ARCHIVE PROJECTS ---
    "glassmorphism-study": {
        title: "Glass UI Study",
        cta: "View Case",
        excerpt: "Exploring the limits of transparency, blur, and lighting in modern interface design.",
        liveLink: "#",
        fullStory: [
            "This was a technical exploration into 'The Frosted Look'. I wanted to see how far backdrop-filters could be pushed without sacrificing accessibility or performance in a browser environment.",
            "Using Figma's advanced layer styles, I developed a system where contrast is maintained through subtle inner borders rather than heavy drop shadows. This creates a much 'cleaner' glass effect that feels like physical hardware.",
            "I eventually translated these styles into Tailwind CSS, creating a custom utility class library for high-end SaaS applications that need a futuristic, layered aesthetic."
        ],
        mainImg: "https://images.unsplash.com/photo-1613909209472-7b0b23c15abc?q=80&w=1000",
    },
    "crypto-wallet-concept": {
        title: "Crypto Wallet",
        cta: "View Concept",
        excerpt: "A mobile-first approach to digital asset management focusing on security through visual trust.",
        liveLink: "#",
        fullStory: [
            "Crypto interfaces are notoriously complex. For this vault entry, I focused on 'The Onboarding Loop'—making the seed phrase backup process feel less like a chore and more like a high-security ceremony.",
            "The UI uses a dark-brutalist theme, utilizing high-contrast typography (Inter and Bricolage) to make transaction data readable at a glance. I used a 4px grid to ensure every element was mathematically aligned.",
            "I integrated custom 3D coin renders created in Blender to give the portfolio view a premium, tangible feel. The result is a wallet that feels like a physical bank vault in your pocket."
        ],
        mainImg: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000",
    },
    "brutalist-web": {
        title: "Brutalist Web",
        category: "Web Concept",
        cta: "View Layout",
        excerpt: "Breaking the 'boring' web layout rules with oversized type and raw layouts.",
        liveLink: "#",
        fullStory: [
            "This project is a rebellion against standard 'corporate' layouts. I experimented with extreme typography scales and raw, unpolished borders to create a 'Director's Cut' web experience.",
            "The design relies heavily on horizontal scrolling and fixed background images to create a layered parallax effect. I utilized Framer Motion to stagger the appearance of each section, making the raw layout feel intentional and smooth.",
            "By removing all unnecessary gradients and shadows, the focus remains purely on content and structure—a true study in 'Information Architecture' over 'Decoration'."
        ],
        mainImg: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
    }
};

// Featured works on the home page (was components/workgrid.tsx).
export const featuredProjects = [
    {
        id: 1,
        slug: "geeom-securities",
        title: "Geeom Securities",
        category: "Web Design & Frontend Development",
        size: "md:col-span-8",
        img: "/Projects/geeom.webp",
    },
    {
        id: 2,
        slug: "chirpy",
        title: "Chirpy App",
        category: "UI/UX Redesign - Conceptual",
        size: "md:col-span-4",
        img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070",
    },
    {
        id: 3,
        slug: "brand-system",
        title: "Brand System",
        category: "Design System",
        size: "md:col-span-4",
        img: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070",
    },
    {
        id: 4,
        slug: "ecommerce-web",
        title: "E-Commerce Web",
        category: "Web Development",
        size: "md:col-span-8",
        img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070",
    },
];

// UI Vault entries (was app/archive/design/page.tsx).
export const vaultProjects = [
    {
        id: "v1",
        slug: "glassmorphism-study",
        title: "Glass UI Study",
        year: "2024",
        category: "Interface Exploration",
        img: "https://images.unsplash.com/photo-1613909209472-7b0b23c15abc?q=80&w=1000",
    },
    {
        id: "v2",
        slug: "crypto-wallet-concept",
        title: "Crypto Wallet",
        year: "2025",
        category: "Mobile Design",
        img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000",
    },
    {
        id: "v3",
        slug: "brutalist-web",
        title: "Brutalist Web",
        year: "2023",
        category: "Web Concept",
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
    },
];

export const projectSlugs = Object.keys(projectsData);

export function getProject(slug: string) {
    return projectsData[slug];
}

export function getNextProject(slug: string) {
    const index = projectSlugs.indexOf(slug);
    const next = projectSlugs[(index + 1) % projectSlugs.length];
    return { slug: next, ...projectsData[next] };
}
