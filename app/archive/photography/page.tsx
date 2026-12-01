import type { CSSProperties } from "react";
import { photos } from "@/constants/content";
import { pageMetadata } from "@/lib/metadata";
import PhotoGallery from "./PhotoGallery";

export const metadata = pageMetadata({
    title: "Visual Logs — Photography",
    description: "Visual Logs: cinematic perspectives and geometric studies through the lens of Saurabh Bisht.",
    path: "/archive/photography",
});

export default function PhotographyLibrary() {
    return (
        <main className="px-5 pb-32 pt-36 md:px-10 md:pt-44">
            <div className="mx-auto max-w-7xl">
                <header className="mb-20 text-center">
                    <p className="kicker enter" data-plain="">Visual Journal</p>
                    <h1 className="enter-settle mt-5 font-display text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
                        Visual <span className="italic text-tomato">Logs.</span>
                    </h1>
                    <p className="enter mt-6 font-hand text-3xl text-ink-soft" style={{ "--d": "0.2s" } as CSSProperties}>
                        tap a print to look closer
                    </p>
                </header>

                <PhotoGallery photos={photos} />
            </div>
        </main>
    );
}
