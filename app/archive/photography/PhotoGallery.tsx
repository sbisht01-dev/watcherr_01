"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";

type Photo = { id: number; url: string; title: string; loc: string };

const tilts = ["-2.5deg", "1.8deg", "-1deg", "2.2deg", "-1.6deg", "1deg"];
const tapes = ["var(--color-butter)", "var(--color-sky)", "var(--color-blush)", "var(--color-mint)"];

// next/image needs root-relative paths
const toSrc = (url: string) => (url.startsWith("/") || url.startsWith("http") ? url : `/${url}`);

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
    const [active, setActive] = useState<number | null>(null);
    const [broken, setBroken] = useState<number[]>([]);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const lenis = useLenis();

    // Photos whose file is missing or in a format browsers can't show (e.g. .heif) are hidden
    const visible = photos.filter((p) => !broken.includes(p.id));
    const current = active === null ? null : visible[active];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (current && !dialog.open) {
            dialog.showModal();
            lenis?.stop();
        } else if (!current && dialog.open) {
            dialog.close();
        }
    }, [current, lenis]);

    const step = (dir: number) => setActive((i) => (i === null ? i : (i + dir + visible.length) % visible.length));

    return (
        <>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((photo, i) => (
                    <li key={photo.id} data-reveal="drop" style={{ "--d": `${(i % 3) * 0.1}s` } as CSSProperties}>
                        <button
                            type="button"
                            onClick={() => setActive(i)}
                            className="print group w-full cursor-zoom-in pb-4 text-left"
                            style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}
                            aria-label={`Open “${photo.title}”, ${photo.loc}`}
                        >
                            <span aria-hidden="true" className="tape -top-3 left-1/2 -translate-x-1/2 rotate-3" style={{ "--tape": tapes[i % tapes.length] } as CSSProperties} />
                            <span className="relative block aspect-[4/5] overflow-hidden bg-paper-deep">
                                <Image
                                    src={toSrc(photo.url)}
                                    alt={`${photo.title} — ${photo.loc}`}
                                    fill
                                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
                                    className="object-cover transition-[scale] duration-700 ease-paper group-hover:scale-[1.04]"
                                    onError={() => setBroken((b) => (b.includes(photo.id) ? b : [...b, photo.id]))}
                                />
                            </span>
                            <span className="flex items-baseline justify-between px-2 pt-4">
                                <span className="font-hand text-2xl text-ink">{photo.title}</span>
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-tomato-ink">{photo.loc}</span>
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            <dialog
                ref={dialogRef}
                aria-label={current ? `${current.title}, ${current.loc}` : "Photo viewer"}
                onClose={() => {
                    setActive(null);
                    lenis?.start();
                }}
                onClick={(e) => e.target === e.currentTarget && setActive(null)}
                onKeyDown={(e) => {
                    if (e.key === "ArrowRight") step(1);
                    if (e.key === "ArrowLeft") step(-1);
                }}
                className="m-auto h-[100svh] max-h-none w-full max-w-none bg-transparent p-4 backdrop:bg-ink/85 md:p-10"
            >
                {current && (
                    <figure className="flex h-full flex-col items-center justify-center animate-[lightbox-in_0.5s_var(--ease-paper)]">
                        <div className="relative w-full max-w-[min(64rem,82svh)] flex-1 bg-card p-3 pb-16 shadow-[var(--shadow-lift)] [background-image:var(--grain)] md:p-4 md:pb-20">
                            <div className="relative h-full w-full">
                                <Image src={toSrc(current.url)} alt={`${current.title} — ${current.loc}`} fill sizes="(min-width: 1024px) 1000px, 100vw" className="object-contain" />
                            </div>
                            <figcaption className="absolute inset-x-4 bottom-3 flex items-baseline justify-between md:bottom-5 md:inset-x-6">
                                <span className="font-hand text-3xl">{current.title}</span>
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-tomato-ink">
                                    {current.loc} · Captured by Saurabh Bisht
                                </span>
                            </figcaption>
                        </div>
                        <div className="mt-5 flex gap-3">
                            {visible.length > 1 && (
                                <button type="button" onClick={() => step(-1)} className="btn-stamp rotate-0 bg-card text-ink [box-shadow:none]">
                                    ← Prev
                                </button>
                            )}
                            <button type="button" onClick={() => setActive(null)} className="btn-stamp" autoFocus>
                                Close ✕
                            </button>
                            {visible.length > 1 && (
                                <button type="button" onClick={() => step(1)} className="btn-stamp rotate-0 bg-card text-ink [box-shadow:none]">
                                    Next →
                                </button>
                            )}
                        </div>
                    </figure>
                )}
            </dialog>
        </>
    );
}
