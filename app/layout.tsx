import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Fraunces } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SmoothScroll from "@/components/providers/SmoothScroll";
import RevealObserver from "@/components/providers/RevealObserver";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { site, siteUrl } from "@/lib/site";
import { defaultOgImage } from "@/lib/metadata";

const fraunces = Fraunces({
    subsets: ["latin"],
    style: ["normal", "italic"],
    axes: ["SOFT"],
    variable: "--font-fraunces",
    display: "swap",
});

const bricolage = Bricolage_Grotesque({
    subsets: ["latin"],
    variable: "--font-bricolage",
    display: "swap",
});

const caveat = Caveat({
    subsets: ["latin"],
    variable: "--font-caveat",
    display: "swap",
    preload: false, // decorative — never block first paint on it
});

export const viewport: Viewport = {
    themeColor: site.themeColor,
    colorScheme: "light",
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: site.title, template: `%s — ${site.name}` },
    description: site.description,
    applicationName: `${site.name} — Portfolio`,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    publisher: site.name,
    keywords: [
        "Saurabh Bisht",
        "UI/UX Designer",
        "UI UX Designer Ghaziabad",
        "Product Designer India",
        "Design Systems",
        "Figma",
        "Next.js Developer",
        "Portfolio",
    ],
    category: "design",
    openGraph: {
        type: "website",
        locale: "en_IN",
        siteName: `${site.name} — Portfolio`,
        title: site.title,
        description: site.description,
        images: [defaultOgImage],
    },
    twitter: {
        card: "summary_large_image",
        title: site.title,
        description: site.description,
        images: [{ url: defaultOgImage.url, alt: defaultOgImage.alt }],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    formatDetection: { email: false, address: false, telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${fraunces.variable} ${bricolage.variable} ${caveat.variable}`}
        >
            <head>
                {/* Flag JS before first paint so scroll-reveal never hides content for no-JS visitors or crawlers without JS */}
                <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
            </head>
            <body className="antialiased">
                <SmoothScroll>
                    <Navbar />
                    <div id="main" tabIndex={-1} className="overflow-x-clip outline-none">
                        {children}
                    </div>
                    <Footer />
                </SmoothScroll>
                <RevealObserver />
                <SpeedInsights />
            </body>
        </html>
    );
}
