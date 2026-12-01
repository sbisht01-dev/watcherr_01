import type { CSSProperties } from "react";
import PaperImage from "@/components/paper/PaperImage";
import Link from "next/link";
import { featuredProjects } from "@/constants/projects";
import { CurlyArrow, Scribble } from "@/components/paper/Doodles";

const tilts = ["-1.2deg", "1.4deg", "-0.8deg", "0.9deg"];
const tapes = ["var(--color-butter)", "var(--color-lilac)", "var(--color-mint)", "var(--color-blush)"];
const patterns = [undefined, "stripes", "dots", undefined] as const;
const mats = ["var(--color-sky)", "var(--color-peach)", "var(--color-lilac)", "var(--color-mint)"];

export default function WorkGrid() {
    return (
        <section id="work" aria-labelledby="work-title" className="relative px-5 py-24 md:px-10 md:py-32">
            <div className="mx-auto max-w-7xl">
                <header className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
                    <div data-reveal className="max-w-2xl">
                        <h2 id="work-title" className="font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.9]">
                            Selected{" "}
                            <span className="relative inline-block italic text-tomato">
                                Works
                                <Scribble className="draw absolute -bottom-2 left-0 h-3 w-full text-tomato/70" strokeWidth={4} />
                            </span>
                        </h2>
                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
                            A curated selection of projects focusing on user-centric design and technical excellence.
                        </p>
                    </div>
                    <div data-reveal className="flex items-center gap-2 self-start md:self-end" style={{ "--d": "0.15s" } as CSSProperties}>
                        <CurlyArrow className="draw hidden h-12 w-20 -scale-x-100 rotate-12 text-ink-mute md:block" />
                        <p className="font-hand text-3xl text-ink-soft">
                            ({featuredProjects.length.toString().padStart(2, "0")} Projects)
                        </p>
                    </div>
                </header>

                <ul className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12 md:gap-y-20">
                    {featuredProjects.map((project, i) => {
                        const wide = project.size.includes("8");
                        return (
                            <li
                                key={project.id}
                                className={project.size}
                                data-reveal="drop"
                                style={{ "--d": `${(i % 2) * 0.12}s`, "--drop-rot": i % 2 ? "4deg" : "-4deg" } as CSSProperties}
                            >
                                <Link
                                    href={`/work/${project.slug}`}
                                    className="print group"
                                    style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="tape -top-3.5 left-8 -rotate-6"
                                        data-pattern={patterns[i % patterns.length]}
                                        style={{ "--tape": tapes[i % tapes.length] } as CSSProperties}
                                    />
                                    <span
                                        aria-hidden="true"
                                        className="tape -top-3 right-6 rotate-[5deg]"
                                        style={{ "--tape": tapes[(i + 2) % tapes.length], "--tape-w": "70px" } as CSSProperties}
                                    />

                                    <div
                                        className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:h-[clamp(320px,34vw,460px)]"
                                        style={{ backgroundColor: mats[i % mats.length] }}
                                    >
                                        <PaperImage
                                            src={project.img}
                                            alt={`${project.title} — ${project.category}`}
                                            fill
                                            sizes={wide ? "(min-width: 1280px) 820px, (min-width: 768px) 64vw, 100vw" : "(min-width: 1280px) 400px, (min-width: 768px) 32vw, 100vw"}
                                            className="object-cover saturate-[0.9] transition-[scale,filter] duration-700 ease-paper group-hover:scale-[1.03] group-hover:saturate-100"
                                        />
                                    </div>

                                    <div className="flex items-end justify-between gap-4 px-2 pb-5 pt-4">
                                        <div>
                                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-mute">
                                                {project.category}
                                            </p>
                                            <h3 className="mt-1.5 font-display text-2xl font-semibold md:text-3xl">{project.title}</h3>
                                        </div>
                                        <span
                                            aria-hidden="true"
                                            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink text-ink transition-[rotate,background-color,color] duration-500 ease-spring -rotate-45 group-hover:rotate-0 group-hover:bg-ink group-hover:text-card"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M1 7.5h13M14 7.5 8 1.5M14 7.5l-6 6" />
                                            </svg>
                                        </span>
                                    </div>

                                    <span aria-hidden="true" className="absolute -top-7 right-1 font-hand text-2xl text-tomato-ink rotate-6 md:-right-3">
                                        No.{String(i + 1).padStart(2, "0")}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
