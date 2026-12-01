/**
 * Single source of truth for site-wide identity + SEO values.
 *
 * Set NEXT_PUBLIC_SITE_URL in your hosting env (e.g. https://saurabhbisht.design)
 * so canonical URLs, the sitemap and Open Graph tags point at your real domain.
 * On Vercel it falls back to the production domain automatically.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
    name: "Saurabh Bisht",
    shortName: "Saurabh",
    title: "Saurabh Bisht — UI/UX Designer in Ghaziabad",
    description:
        "Portfolio of Saurabh Bisht, a UI/UX Designer based in Ghaziabad, India — interface design, product redesigns, design systems and Next.js development.",
    jobTitle: "UI/UX Designer",
    company: "Tfrenzy Pvt. Ltd",
    location: { city: "Ghaziabad", region: "Uttar Pradesh", country: "IN", countryName: "India" },
    email: "saurabhb7678@gmail.com",
    socials: [
        { name: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-bisht-b11822236/" },
        { name: "GitHub", href: "https://github.com/sbisht01-dev" },
        { name: "Instagram", href: "https://www.instagram.com/watcherr_76/" },
    ],
    skills: ["UI/UX Design", "Figma", "Blender", "React.js", "Next.js", "Design Systems", "Product Redesign"],
    themeColor: "#F4EEE2",

    /** Shown in the hero, footer and mobile menu. Set open: false when you're booked. */
    availability: {
        open: true,
        label: "Open for freelance projects",
        window: "Q1 - 2027",
    },

    /** Start of your first professional role (Dimension Financial). Years of experience are counted from here. */
    careerStart: "2024-03",
};

/** Whole years since careerStart — recalculated on every deploy, so "02+" becomes "03+" on its own. */
export function yearsOfExperience(now = new Date()) {
    const [y, m] = site.careerStart.split("-").map(Number);
    const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
    return Math.max(1, Math.floor(months / 12));
}

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
