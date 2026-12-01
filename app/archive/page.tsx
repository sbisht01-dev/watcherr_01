import type { CSSProperties } from "react";
import PaperImage from "@/components/paper/PaperImage";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Archive",
    description: "Explore Saurabh Bisht's archive — the UI Vault of interface experiments and Visual Logs of photography.",
    path: "/archive",
});

const drawers = [
    {
        href: "/archive/design",
        label: "Explorations",
        title: "UI",
        accent: "Vault.",
        desc: "A collection of experimental interfaces and discarded concepts.",
        img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000",
        folder: "var(--color-sky)",
        tilt: "-1.5deg",
    },
    {
        href: "/archive/photography",
        label: "Captured Moments",
        title: "Visual",
        accent: "Logs.",
        desc: "Cinematic perspectives and geometric studies through the lens.",
        img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1000",
        folder: "var(--color-peach)",
        tilt: "1.2deg",
    },
];

export default function ArchiveChoicePage() {
    return (
        <main className="px-5 pb-32 pt-36 md:px-10 md:pt-44">
            <div className="mx-auto max-w-6xl">
                <header className="mb-20 text-center">
                    <p className="kicker enter" data-plain="">Pick a drawer</p>
                    <h1 className="enter-settle mt-5 font-display text-[clamp(3.5rem,10vw,8rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
                        The <span className="italic text-tomato">Archive.</span>
                    </h1>
                </header>

                <div className="relative grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-16">
                    {drawers.map((d, i) => (
                        <Link
                            key={d.href}
                            href={d.href}
                            className="folder group enter-place block"
                            style={{ "--tilt": d.tilt, "--folder": d.folder, "--d": `${0.15 + i * 0.12}s` } as CSSProperties}
                        >
                            <div className="relative aspect-[5/4]">
                                <div className="folder-back absolute inset-0" />
                                <div className="folder-paper absolute inset-x-[9%] bottom-[14%] top-[9%] overflow-hidden bg-card p-2 shadow-[var(--shadow-paper)]">
                                    <div className="relative h-full w-full overflow-hidden">
                                        <PaperImage src={d.img} alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
                                    </div>
                                </div>
                                <div className="folder-front absolute inset-x-0 bottom-0 flex h-[72%] flex-col justify-end p-7 md:p-9">
                                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-tomato-ink">{d.label}</p>
                                    <h2 className="mt-2 font-display text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-none">
                                        {d.title} <span className="italic">{d.accent}</span>
                                    </h2>
                                    <p className="mt-3 max-w-xs text-[0.95rem] leading-snug text-ink-soft">{d.desc}</p>
                                </div>
                            </div>
                        </Link>
                    ))}

                    <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 -rotate-12 place-items-center rounded-full border-2 border-dashed border-tomato bg-paper font-display text-2xl font-semibold italic text-tomato-ink max-md:hidden"
                    >
                        or
                    </span>
                </div>
            </div>
        </main>
    );
}
