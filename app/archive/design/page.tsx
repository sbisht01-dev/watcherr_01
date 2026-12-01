import type { CSSProperties } from "react";
import PaperImage from "@/components/paper/PaperImage";
import Link from "next/link";
import { vaultProjects } from "@/content/projects";
import { yearsOfExperience } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Scribble } from "@/components/paper/Doodles";

export const metadata = pageMetadata({
    title: "UI Vault",
    description: "A curated archive of interface experiments, design systems, and technical prototypes by Saurabh Bisht.",
    path: "/archive/design",
});

const tilts = ["-2deg", "1.5deg", "-1deg"];
const tapes = ["var(--color-mint)", "var(--color-blush)", "var(--color-butter)"];

export default function UIVault() {
    return (
        <main className="px-5 pb-32 pt-36 md:px-10 md:pt-44">
            <div className="mx-auto max-w-7xl">
                <header className="mb-20 max-w-3xl">
                    <p className="kicker enter">Design Lab</p>
                    <h1 className="enter-settle mt-5 font-display text-[clamp(3.5rem,10vw,8rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
                        UI{" "}
                        <span className="relative inline-block italic text-tomato">
                            Vault.
                            <Scribble className="draw-now absolute -bottom-2 left-0 h-3 w-full text-tomato/70" strokeWidth={4} />
                        </span>
                    </h1>
                    <p className="enter mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl" style={{ "--d": "0.2s" } as CSSProperties}>
                        A curated archive of interface experiments, design systems, and technical prototypes from {yearsOfExperience()}+ years of practice.
                    </p>
                </header>

                <ul className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
                    {vaultProjects.map((project, i) => (
                        <li key={project.slug} data-reveal="drop" style={{ "--d": `${(i % 3) * 0.1}s` } as CSSProperties}>
                            <Link href={`/work/${project.slug}`} className="print group pb-5" style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}>
                                <span aria-hidden="true" className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" data-pattern="dots" style={{ "--tape": tapes[i % tapes.length] } as CSSProperties} />
                                <div className="relative aspect-square overflow-hidden bg-paper-deep">
                                    <PaperImage
                                        src={(project.thumbnail?.src ? project.thumbnail : project.cover).src}
                                        alt={(project.thumbnail?.src ? project.thumbnail : project.cover).alt || `${project.title} — ${project.category}`}
                                        fill
                                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"
                                        className="object-cover transition-[scale] duration-700 ease-paper group-hover:scale-[1.04]"
                                    />
                                </div>
                                <div className="flex items-start justify-between gap-3 px-2 pt-4">
                                    <div>
                                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-mute">
                                            #{(i + 1).toString().padStart(2, "0")} · {project.category}
                                        </p>
                                        <h2 className="mt-1.5 font-display text-2xl font-semibold">{project.title}</h2>
                                    </div>
                                    <span className="font-hand text-2xl text-tomato-ink">{project.year}</span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
