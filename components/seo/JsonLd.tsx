import { absoluteUrl, site, siteUrl } from "@/lib/site";

/** Renders schema.org structured data. `<` is escaped so content can't break out of the tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export function personSchema() {
    return {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: siteUrl,
        image: absoluteUrl("/icons/icon-512.png"),
        email: `mailto:${site.email}`,
        jobTitle: site.jobTitle,
        worksFor: { "@type": "Organization", name: site.company },
        address: {
            "@type": "PostalAddress",
            addressLocality: site.location.city,
            addressRegion: site.location.region,
            addressCountry: site.location.country,
        },
        knowsAbout: site.skills,
        sameAs: site.socials.map((s) => s.href),
    };
}

export function homeSchema() {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": websiteId,
                url: siteUrl,
                name: `${site.name} — Portfolio`,
                description: site.description,
                inLanguage: "en",
                publisher: { "@id": personId },
            },
            {
                "@type": "ProfilePage",
                "@id": `${siteUrl}/#profile`,
                url: siteUrl,
                name: site.title,
                isPartOf: { "@id": websiteId },
                mainEntity: { "@id": personId },
            },
            personSchema(),
        ],
    };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}
