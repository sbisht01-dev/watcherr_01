import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import PaperImage from "@/components/paper/PaperImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import TornEdge from "@/components/paper/TornEdge";
import { Scribble } from "@/components/paper/Doodles";
import { JsonLd, breadcrumbSchema, personId } from "@/components/seo/JsonLd";
import { getNextProject, getProject, projectSlugs } from "@/constants/projects";
import { defaultOgImage, pageMetadata } from "@/lib/metadata";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

const sheetColors = ["var(--color-sky)", "var(--color-peach)", "var(--color-lilac)", "var(--color-mint)", "var(--color-butter)", "var(--color-blush)"];

export const dynamicParams = false;

export function generateStaticParams() {
    return projectSlugs.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const project = getProject(id);
    if (!project) return {};
    // Per-project social card from `npm run og`; falls back to the site card if not generated yet
    const card = `/og/work-${id}.png`;
    const image = existsSync(join(process.cwd(), "public", card))
        ? { url: card, alt: `${project.title} — case study by ${site.name}`, width: 1200, height: 630 }
        : defaultOgImage;
    return pageMetadata({ title: project.title, description: project.excerpt, path: `/work/${id}`, type: "article", image });
}

export default async function ProjectPage({ params }: Props) {
    const { id } = await params;
    const data = getProject(id);
    if (!data) notFound();

    const next = getNextProject(id);
    const index = projectSlugs.indexOf(id);
    const sheet = sheetColors[index % sheetColors.length];
    const hasLink = data.liveLink && data.liveLink !== "#";

    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${absoluteUrl(`/work/${id}`)}#work`,
                name: data.title,
                headline: data.title,
                description: data.excerpt,
                text: data.fullStory.join("\n\n"),
                url: absoluteUrl(`/work/${id}`),
                image: data.mainImg.startsWith("http") ? data.mainImg : absoluteUrl(data.mainImg),
                author: { "@id": personId },
                creator: { "@id": personId },
                ...(hasLink ? { sameAs: data.liveLink } : null),
            },
            breadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Selected Works", path: "/#work" },
                { name: data.title, path: `/work/${id}` },
            ]),
        ],
    };

    return (
        <main>
            <JsonLd data={schema} />

            {/* The hook */}
            <header className="px-5 pb-20 pt-36 md:px-10 md:pt-44">
                <div className="mx-auto max-w-7xl">
                    <nav aria-label="Breadcrumb">
                        <Link href="/#work" className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft hover:text-tomato-ink">
                            <svg width="14" height="14" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
                                <path d="M14 7.5H1M1 7.5l6-6M1 7.5l6 6" />
                            </svg>
                            Gallery
                        </Link>
                    </nav>

                    <h1 className="enter-settle mt-10 font-display text-[clamp(3.25rem,11vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.04em]">
                        {data.title}
                        <span className="text-tomato">.</span>
                    </h1>
                    {data.category && (
                        <p className="label-tape enter mt-6 text-sm" style={{ "--d": "0.2s", "--tilt": "-1.5deg" } as CSSProperties}>
                            {data.category}
                        </p>
                    )}

                    <div className="enter mt-12 flex flex-col items-start justify-between gap-10 border-t border-dashed border-ink/25 pt-10 md:flex-row md:items-center" style={{ "--d": "0.25s" } as CSSProperties}>
                        <p className="max-w-2xl text-xl leading-relaxed text-ink-soft md:text-2xl">{data.excerpt}</p>
                        {hasLink ? (
                            <a href={data.liveLink} target="_blank" rel="noopener noreferrer" className="btn-ink shrink-0">
                                {data.cta || "View Live"}
                                <span className="btn-dot" aria-hidden="true">
                                    <svg width="14" height="14" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                        <path d="M3 12 12 3M5 3h7v7" />
                                    </svg>
                                </span>
                                <span className="sr-only">(opens in a new tab)</span>
                            </a>
                        ) : (
                            <p className="shrink-0 font-hand text-3xl text-tomato-ink -rotate-2">{data.cta} — coming soon</p>
                        )}
                    </div>
                </div>
            </header>

            {/* The reveal */}
            <section aria-labelledby="reveal-title" className="sheet px-5 pb-28 pt-24 md:px-10" style={{ "--sheet": sheet } as CSSProperties}>
                <TornEdge side="top" seed={40 + index} />
                <div className="mx-auto max-w-6xl">
                    <div data-reveal className="mb-14 text-center">
                        <p className="kicker" data-plain="">Visual Interface</p>
                        <h2 id="reveal-title" className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold">
                            The Reveal<span className="italic text-tomato">.</span>
                        </h2>
                    </div>
                    <figure className="print mx-auto pb-4" style={{ "--tilt": "-0.5deg" } as CSSProperties}>
                        <span aria-hidden="true" className="tape -left-3 -top-2 -rotate-[32deg] md:-left-6" data-pattern="stripes" style={{ "--tape": "var(--color-butter)" } as CSSProperties} />
                        <span aria-hidden="true" className="tape -right-3 -top-2 rotate-[32deg] md:-right-6" style={{ "--tape": "var(--color-blush)" } as CSSProperties} />
                        <PaperImage
                            src={data.mainImg}
                            alt={`${data.title} — interface preview`}
                            width={1600}
                            height={1000}
                            sizes="(min-width: 1152px) 1132px, 96vw"
                            fetchPriority="high"
                            className="h-auto w-full bg-paper-deep"
                        />
                        <figcaption className="px-2 pt-4 font-hand text-2xl text-ink-soft">{data.title}</figcaption>
                    </figure>
                </div>
            </section>

            {/* The deep dive */}
            <section aria-labelledby="insight-title" className="px-5 py-28 md:px-10 md:py-36">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <div data-reveal className="lg:sticky lg:top-32">
                            <p className="kicker">Case notes</p>
                            <h2 id="insight-title" className="mt-5 font-display text-4xl font-semibold md:text-5xl">
                                Project{" "}
                                <span className="relative inline-block italic text-tomato-ink">
                                    Insight
                                    <Scribble className="draw absolute -bottom-1 left-0 h-2.5 w-full text-tomato/70" strokeWidth={4} />
                                </span>
                            </h2>
                        </div>
                    </div>
                    <div data-reveal className="lg:col-span-8">
                        <div className="notebook text-lg text-ink-soft md:text-xl md:[--line:2.25rem]" style={{ rotate: "0.4deg" } as CSSProperties}>
                            {data.fullStory.map((para, i) => (
                                <p key={i} className={i ? "mt-[var(--line)]" : undefined}>
                                    {para}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Next project */}
            <nav aria-label="Next project" className="sheet px-5 md:px-10" style={{ "--sheet": "var(--color-paper-deep)" } as CSSProperties}>
                <TornEdge side="top" seed={60 + index} />
                <Link href={`/work/${next.slug}`} className="group mx-auto flex max-w-7xl flex-col items-center py-28 text-center md:py-36">
                    <span className="font-hand text-3xl text-tomato-ink -rotate-2">Next Project →</span>
                    <span className="mt-6 font-display text-[clamp(3rem,10vw,8.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink/30 transition-colors duration-700 group-hover:text-ink">
                        {next.title}
                        <span className="text-tomato">.</span>
                    </span>
                    <span aria-hidden="true" className="mt-12 grid h-20 w-20 place-items-center rounded-full border-2 border-ink transition-[background-color,color,rotate] duration-500 ease-spring group-hover:rotate-45 group-hover:bg-ink group-hover:text-card">
                        <svg width="28" height="28" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="M3 12 12 3M5 3h7v7" />
                        </svg>
                    </span>
                </Link>
            </nav>
        </main>
    );
}
