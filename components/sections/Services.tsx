import type { CSSProperties } from "react";
import TornEdge from "@/components/paper/TornEdge";
import { services } from "@/constants/content";

const tilts = ["-1.4deg", "1.1deg", "0.8deg", "-1deg"];
const tags = ["var(--color-butter)", "var(--color-peach)", "var(--color-sky)", "var(--color-lilac)", "var(--color-blush)"];

export default function Services() {
    return (
        <section
            id="services"
            aria-labelledby="services-title"
            className="sheet px-5 py-28 md:px-10 md:py-36"
            style={{ "--sheet": "var(--color-mint)" } as CSSProperties}
        >
            <TornEdge side="top" seed={3} />
            <TornEdge side="bottom" seed={11} />

            <div className="mx-auto max-w-7xl">
                <header data-reveal className="mb-16 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
                    <div className="md:col-span-8">
                        <p className="kicker">What I do</p>
                        <h2 id="services-title" className="mt-5 font-display text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.92]">
                            Expertise <span className="font-light italic">&amp;</span> Solutions
                        </h2>
                    </div>
                    <p className="font-hand text-3xl leading-tight text-ink-soft md:col-span-4 md:text-right">
                        ({services.length.toString().padStart(2, "0")} ways I can help)
                    </p>
                </header>

                <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
                    {services.map((service, i) => (
                        <li
                            key={service.id}
                            data-reveal="drop"
                            style={{ "--d": `${(i % 2) * 0.1}s`, "--drop-rot": i % 2 ? "3deg" : "-3deg" } as CSSProperties}
                        >
                            <article
                                className="index-card flex h-full flex-col px-6 pb-7 pt-5 md:px-9"
                                style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}
                            >
                                <span
                                    aria-hidden="true"
                                    className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2"
                                    data-pattern={i % 2 ? "dots" : "stripes"}
                                    style={{ "--tape": tags[(i + 1) % tags.length], "--tape-w": "84px" } as CSSProperties}
                                />
                                <div className="flex h-[2.6rem] items-center justify-between">
                                    <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink-mute">
                                        Service
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="grid h-12 w-12 -rotate-12 place-items-center rounded-full border-2 border-tomato/80 font-display text-lg font-semibold text-tomato-ink"
                                    >
                                        {service.id}
                                    </span>
                                </div>

                                <h3 className="mt-9 font-display text-3xl font-semibold leading-[1.75rem] md:text-4xl md:leading-[3.5rem]">
                                    {service.title}
                                </h3>
                                <p className="mt-3 text-[1.0625rem] leading-7 text-ink-soft">{service.description}</p>

                                <ul aria-label="Tools" className="mt-auto flex flex-wrap gap-2.5 pt-7">
                                    {service.tools.map((tool, j) => (
                                        <li key={tool} className="paper-tag" style={{ "--tag": tags[(i + j) % tags.length] } as CSSProperties}>
                                            {tool}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
