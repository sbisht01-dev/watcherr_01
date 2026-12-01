import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PaperPlane } from "@/components/paper/Doodles";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-20 pt-32">
            <p aria-hidden="true" className="emboss pointer-events-none absolute inset-0 grid select-none place-items-center font-display text-[32vw] font-black leading-none opacity-60">
                Lost
            </p>

            <div className="relative text-center">
                <div className="enter-place mx-auto w-fit">
                    <div className="sticky-note px-10 py-8 md:px-16 md:py-12" style={{ "--tilt": "-3deg", "--note": "var(--color-butter)" } as CSSProperties}>
                        <span aria-hidden="true" className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" style={{ "--tape": "var(--color-sky)" } as CSSProperties} />
                        <h1 className="font-display text-[clamp(5rem,18vw,11rem)] font-semibold leading-none tracking-[-0.05em]">
                            404<span className="text-tomato">.</span>
                        </h1>
                    </div>
                </div>

                <PaperPlane className="bob mx-auto mt-10 h-12 w-16" />

                <p className="enter mt-6 font-mono text-xs uppercase tracking-[0.3em] text-ink-soft" style={{ "--d": "0.2s" } as CSSProperties}>
                    The page you requested has drifted into the void.
                </p>

                <Link href="/" className="btn-ink enter mt-10" style={{ "--d": "0.35s" } as CSSProperties}>
                    Return to Reality
                    <span className="btn-dot" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 7.5h13M14 7.5 8 1.5M14 7.5l-6 6" />
                        </svg>
                    </span>
                </Link>
            </div>
        </main>
    );
}
