import type { CSSProperties } from "react";
import { impactTiles, skills } from "@/constants/content";
import { scrapMask } from "@/components/paper/torn";
import { Viewfinder } from "@/components/paper/Doodles";

const labelColors = ["var(--color-lilac)", "var(--color-peach)", "var(--color-sky)", "var(--color-butter)"];
const labelTilts = ["-1.5deg", "1deg", "-0.5deg", "1.5deg"];
const scrapColors = ["var(--color-peach)", "var(--color-lilac)", "var(--color-sky)"];

export default function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
            <div className="mx-auto flex max-w-7xl flex-col gap-24 md:gap-32">
                {/* Perspective + skills */}
                <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
                    <div data-reveal className="lg:col-span-8">
                        <p className="kicker">The Perspective</p>
                        <h2
                            id="about-title"
                            className="mt-8 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] font-medium leading-[1.02] tracking-[-0.03em]"
                        >
                            I see the world as a{" "}
                            <span className="relative inline-block px-[0.18em] italic text-tomato">
                                frame
                                <Viewfinder className="draw absolute -inset-x-[0.02em] -inset-y-[0.02em] h-[calc(100%+0.04em)] w-[calc(100%+0.04em)] text-ink" strokeWidth={3} />
                            </span>
                            . My goal is to capture its <span className="marker-rainbow">vibrancy</span> through design.
                        </h2>
                    </div>

                    <div data-reveal className="lg:col-span-4 lg:pt-14" style={{ "--d": "0.15s" } as CSSProperties}>
                        <p className="kicker" data-plain="">Technical Arsenal // 2026</p>
                        <ul className="mt-8 flex flex-col gap-5">
                            {skills.map((skill, i) => (
                                <li key={skill.name} className="group flex flex-wrap items-center gap-x-4 gap-y-1">
                                    <span
                                        className="label-tape text-xl transition-[rotate] duration-500 ease-spring group-hover:rotate-0 md:text-2xl"
                                        style={{ "--label": labelColors[i % labelColors.length], "--tilt": labelTilts[i % labelTilts.length] } as CSSProperties}
                                    >
                                        {skill.name}
                                    </span>
                                    <span className="font-hand text-2xl text-ink-soft">{skill.type}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bio on a notebook page + sticky notes */}
                <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-12 lg:gap-20">
                    <div data-reveal className="md:col-span-7">
                        <div className="notebook text-[1.0625rem] text-ink-soft md:text-lg" style={{ rotate: "-0.6deg" } as CSSProperties}>
                            <span
                                aria-hidden="true"
                                className="tape -top-3 right-10 rotate-3"
                                data-pattern="stripes"
                                style={{ "--tape": "var(--color-blush)" } as CSSProperties}
                            />
                            <p>
                                My journey started where design meets the terminal. At{" "}
                                <strong className="marker font-semibold text-ink" style={{ "--marker": "var(--color-peach)" } as CSSProperties}>
                                    Dimension Financial
                                </strong>
                                , I engineered a complete HRMS from scratch—a challenge that solidified my belief that a designer&apos;s greatest tool is an understanding of the code.
                            </p>
                            <p className="mt-8">
                                Now at{" "}
                                <strong className="marker font-semibold text-ink" style={{ "--marker": "var(--color-mint)", "--marker-delay": "0.6s" } as CSSProperties}>
                                    Tfrenzy Pvt. Ltd
                                </strong>
                                , I specialize in turning technical requirements into vibrant digital experiences across desktop, web, and mobile platforms.
                            </p>
                            <p className="mt-8">
                                I am a <em className="mr-[0.15em] font-display font-semibold text-ink">Modern Minimalist</em> by heart, but I believe in &ldquo;Adaptive Design&rdquo;—breaking the grid when the story demands it.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row md:col-span-5 md:flex-col md:pt-6">
                        <div data-reveal="drop" className="flex-1" style={{ "--d": "0.1s" } as CSSProperties}>
                            <div className="sticky-note p-7" style={{ "--note": "var(--color-butter)", "--tilt": "2.5deg" } as CSSProperties}>
                                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-tomato-ink">The Hybrid Edge</h3>
                                <p className="mt-4 font-display text-3xl font-semibold leading-tight">
                                    Full-Stack Logic
                                    <br />
                                    <span className="font-hand text-4xl font-normal text-ink-soft">meets Visual Soul</span>
                                </p>
                            </div>
                        </div>
                        <div data-reveal="drop" className="flex-1 md:ml-10" style={{ "--d": "0.25s", "--drop-rot": "4deg" } as CSSProperties}>
                            <div className="sticky-note p-7" style={{ "--note": "var(--color-sky)", "--tilt": "-2deg" } as CSSProperties}>
                                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-tomato-ink">Current Mission</h3>
                                <p className="mt-4 font-display text-3xl font-semibold leading-tight">
                                    Designing UI
                                    <br />
                                    <span className="font-hand text-4xl font-normal text-ink-soft">@ Tfrenzy</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Impact: torn scraps */}
                <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:gap-10">
                    {impactTiles.map((tile, i) => (
                        <li
                            key={tile.title}
                            data-reveal="drop"
                            style={{ "--d": `${i * 0.1}s`, "--drop-rot": i % 2 ? "5deg" : "-5deg" } as CSSProperties}
                        >
                            <div
                                className="scrap-shadow transition-[rotate,translate] duration-700 ease-paper hover:-translate-y-1.5 hover:rotate-0"
                                style={{ rotate: ["-1.5deg", "1.2deg", "-0.8deg"][i] } as CSSProperties}
                            >
                                <div
                                    className="scrap flex aspect-[16/11] flex-col justify-between p-8 md:p-9"
                                    style={{ "--scrap": scrapColors[i % scrapColors.length], "--scrap-mask": scrapMask(31 + i * 17) } as CSSProperties}
                                >
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-ink-soft">{tile.tag}</span>
                                    <p className="font-display text-3xl font-semibold leading-none md:text-[2rem]">
                                        {tile.title}
                                        <span className="mt-2 block font-hand text-2xl font-normal text-ink-soft">{tile.sub}</span>
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
