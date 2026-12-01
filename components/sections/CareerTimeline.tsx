import type { CSSProperties } from "react";
import TornEdge from "@/components/paper/TornEdge";
import { careerData } from "@/constants/experience";

export default function CareerTimeline() {
    return (
        <section
            aria-labelledby="career-title"
            className="sheet overflow-x-clip px-5 py-28 md:px-10 md:py-36"
            style={{ "--sheet": "var(--color-blush)" } as CSSProperties}
        >
            <TornEdge side="top" seed={5} />

            <div className="mx-auto max-w-7xl">
                <header data-reveal className="mb-16 lg:mb-10">
                    <p className="kicker">The Roadmap</p>
                    <h2 id="career-title" className="mt-5 font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.9]">
                        Career <span className="italic text-tomato-ink">Timeline.</span>
                    </h2>
                </header>

                <div data-reveal className="relative">
                    {/* Pencil line — horizontal on desktop, vertical on mobile */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1000 40"
                        preserveAspectRatio="none"
                        fill="none"
                        className="draw absolute left-0 top-1/2 hidden h-10 w-full -translate-y-1/2 text-ink/70 lg:block"
                    >
                        <path
                            pathLength={1}
                            d="M0 22c60-6 120 4 180-2s110-8 170 0 130 6 190-1 120-7 180 1 120 5 170-2c40-5 70-3 110 2"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeDasharray="1"
                        />
                    </svg>
                    <span aria-hidden="true" className="absolute left-[0.6rem] top-0 h-full w-0 border-l-2 border-dashed border-ink/35 lg:hidden" />

                    <ol className="relative flex flex-col gap-10 lg:block lg:h-[30rem]">
                        {careerData.map((item, i) => {
                            const above = i % 2 === 0;
                            return (
                                <li
                                    key={`${item.year}-${item.title}`}
                                    className="tl-item relative pl-10"
                                    style={{ "--p": item.position, "--pulse": "236 75 40" } as CSSProperties}
                                    data-side={above ? "above" : "below"}
                                >
                                    {/* Pin on the line */}
                                    <span
                                        aria-hidden="true"
                                        className={`tl-pin absolute left-0 top-6 h-5 w-5 rounded-full border-[3px] border-blush shadow-[0_2px_3px_rgb(40_30_20/0.3)] ${item.current ? "pulse-dot bg-tomato" : "bg-ink"}`}
                                    />

                                    <div className="tl-card scrap-shadow">
                                        <div className="ticket px-6 py-5" style={{ "--notch": "62%" } as CSSProperties}>
                                            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-tomato-ink">{item.year}</p>
                                            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{item.title}</h3>
                                            <p className="mt-1.5 border-t border-dashed border-ink/25 pt-2 text-sm text-ink-soft">{item.company}</p>
                                            {item.duration && (
                                                <span
                                                    className={`mt-3 inline-block rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${item.current ? "bg-tomato text-card" : "bg-paper-deep text-ink-soft"}`}
                                                >
                                                    {item.duration}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    <p aria-hidden="true" className="absolute -bottom-2 right-0 hidden rotate-[-4deg] font-hand text-2xl text-ink-soft lg:block">
                        to be continued…
                    </p>
                </div>
            </div>
        </section>
    );
}
