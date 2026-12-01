"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image that degrades to a hand-drawn paper placeholder if the source
 * fails (e.g. a remote photo that was removed upstream) instead of a broken icon.
 */
export default function PaperImage({ onError, ...props }: ImageProps) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <span
                role="img"
                aria-label={props.alt}
                className={`${props.fill ? "absolute inset-0" : "relative block aspect-[16/10] w-full"} grid place-items-center bg-[color-mix(in_oklab,currentColor_6%,transparent)] text-ink-soft`}
            >
                <span className="flex flex-col items-center gap-2 -rotate-2">
                    <svg aria-hidden="true" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-16 opacity-70">
                        <path d="M4 6c18-2 38-3 56-1 1 12 1 25-1 37-18 2-37 2-55 0-1-12-1-24 0-36z" />
                        <path d="M8 38l14-14 10 9 8-6 16 11" />
                        <circle cx="45" cy="15" r="4" />
                    </svg>
                    <span className="font-hand text-2xl">preview coming soon</span>
                </span>
            </span>
        );
    }

    return (
        // eslint-disable-next-line jsx-a11y/alt-text -- alt is always passed through props
        <Image
            {...props}
            onError={(e) => {
                setFailed(true);
                onError?.(e);
            }}
        />
    );
}
