import type { CSSProperties } from "react";
import PaperScene from "@/components/hero/PaperScene";
import { CurlyArrow, Scribble, Sparkle } from "@/components/paper/Doodles";
import { site, yearsOfExperience } from "@/lib/site";

const swatches = [
    { name: "Peach", hex: "#FFC9AF", v: "var(--color-peach)" },
    { name: "Blush", hex: "#F5C2D0", v: "var(--color-blush)" },
    { name: "Butter", hex: "#F8E39B", v: "var(--color-butter)" },
    { name: "Mint", hex: "#BEE3CD", v: "var(--color-mint)" },
    { name: "Sky", hex: "#BBD5F1", v: "var(--color-sky)" },
    { name: "Lilac", hex: "#D6C8EF", v: "var(--color-lilac)" },
];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-36"
        >
            <PaperScene />

            {/* Debossed watermark */}
            <p
                aria-hidden="true"
                className="emboss pointer-events-none absolute -bottom-[0.3em] left-[-0.04em] -z-10 hidden select-none whitespace-nowrap font-display text-[18vw] font-black leading-none opacity-60 lg:block"
            >
                Interface
            </p>

            <div className="relative z-10 mx-auto w-full max-w-7xl">
                <div className="max-w-3xl">
                    <p className="kicker enter" data-plain="" style={d(0.05)}>
                        {site.availability.open && <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[#2ea05a]" />}
                        Ghaziabad, IN{site.availability.open && " — Available for Projects"}
                    </p>

                    <div className="relative mt-8 w-fit">
                        <p className="enter font-hand text-3xl text-tomato-ink -rotate-3 md:text-4xl" style={d(0.15)}>
                            Hello! I’m
                        </p>
                        <CurlyArrow className="draw-now absolute -right-24 top-1 hidden h-14 w-24 text-ink-soft sm:block" />
                    </div>

                    <h1
                        id="hero-title"
                        className="enter-settle mt-1 font-display text-[clamp(4.25rem,18.5vw,12.5rem)] font-semibold leading-[0.84] tracking-[-0.045em] text-ink"
                    >
                        Saurabh
                        <br />
                        <span className="relative inline-block">
                            {/* Torn peach paper strip behind the surname */}
                            <span
                                aria-hidden="true"
                                className="enter-strip absolute -inset-x-[0.12em] bottom-[0.06em] top-[0.22em] -z-10 -rotate-[1.6deg] bg-peach [background-image:var(--grain)] [clip-path:polygon(0_6%,3%_0,8%_5%,14%_1%,22%_4%,31%_0,40%_5%,52%_1%,61%_4%,72%_0,83%_5%,91%_1%,100%_5%,99%_48%,100%_96%,92%_100%,81%_95%,70%_100%,58%_96%,47%_100%,36%_95%,24%_100%,13%_96%,5%_100%,0_94%,1%_50%)]"
                            />
                            Bisht<span className="text-tomato">.</span>
                        </span>
                    </h1>

                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-10">
                        <p className="enter font-display text-3xl italic text-ink-soft md:text-5xl" style={d(0.35)}>
                            UI/UX Designer
                        </p>
                        <p
                            className="enter label-tape text-sm md:text-base"
                            style={{ ...d(0.45), "--label": "var(--color-sky)", "--tilt": "-2deg" } as CSSProperties}
                        >
                            <span className="text-tomato-ink">@</span> Tfrenzy Pvt. Ltd
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center gap-8 md:gap-12">
                        <a href="#work" className="btn-ink enter text-sm md:text-base" style={d(0.55)}>
                            View My Selected Work
                            <span className="btn-dot" aria-hidden="true">
                                <svg width="14" height="14" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7.5 1v13M7.5 14 1 7.5M7.5 14 14 7.5" />
                                </svg>
                            </span>
                        </a>

                        {/* Experience sticker */}
                        <div className="enter-place" style={d(0.7)}>
                        <div
                            className="sticky-note flex items-center gap-4 px-5 py-4"
                            style={{ "--tilt": "3deg", "--note": "var(--color-butter)" } as CSSProperties}
                        >
                            <span
                                aria-hidden="true"
                                className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3"
                                style={{ "--tape": "var(--color-mint)", "--tape-w": "64px", "--tape-h": "20px" } as CSSProperties}
                            />
                            <span className="font-display text-4xl font-semibold leading-none md:text-5xl">
                                {String(yearsOfExperience()).padStart(2, "0")}
                                <span className="text-tomato">+</span>
                            </span>
                            <span className="font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink-soft">
                                Years of Professional
                                <br />
                                UI design
                            </span>
                        </div>
                        </div>
                    </div>
                </div>

                {/* Paint chips — the old colour strip, now on card stock */}
                <div className="pointer-events-auto absolute -bottom-6 right-0 hidden xl:block" aria-label="Site colour palette">
                    <p className="mb-3 text-right font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
                        Portfolio Site · V.2.0.0
                    </p>
                    <ul className="flex items-end gap-1.5">
                        {swatches.map((s, i) => (
                            <li
                                key={s.name}
                                className="enter group relative h-24 w-11 origin-bottom overflow-hidden rounded-t-[3px] shadow-[var(--shadow-paper)] transition-[height,width] duration-500 ease-paper hover:h-32 hover:w-16"
                                style={{ ...d(0.9 + i * 0.06), backgroundColor: s.v, backgroundImage: "var(--grain)" }}
                            >
                                <span className="absolute inset-x-0 bottom-0 bg-card/90 px-1 py-1 text-center font-mono text-[8px] uppercase tracking-wider text-ink-soft">
                                    {s.hex}
                                </span>
                                <span className="sr-only">{s.name}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-3 flex items-center justify-end gap-2 font-display text-lg italic">
                        <Sparkle className="draw-now h-5 w-5 text-tomato" />
                        Visual <span className="relative">Identity.<Scribble className="draw-now absolute -bottom-1.5 left-0 h-2 w-full text-tomato" strokeWidth={3} /></span>
                    </p>
                </div>
            </div>

            {/* Scroll cue */}
            <div aria-hidden="true" className="bob absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 md:flex">
                <span className="font-hand text-xl text-ink-mute">scroll</span>
                <svg width="14" height="22" viewBox="0 0 14 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="text-ink-mute">
                    <path d="M7 1v19M1 14l6 6 6-6" />
                </svg>
            </div>
        </section>
    );
}
