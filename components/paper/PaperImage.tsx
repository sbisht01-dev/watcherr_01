"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import ImagePlaceholder from "./ImagePlaceholder";
import { canOptimize, toSrc } from "@/lib/content";

/**
 * next/image with paper-friendly fallbacks:
 *  - empty src or a failed load (e.g. a photo removed upstream) → hand-drawn placeholder
 *  - remote hosts not configured in next.config.ts → shown unoptimised instead of erroring
 */
export default function PaperImage({ onError, src, unoptimized, ...props }: ImageProps) {
    const [failed, setFailed] = useState(false);
    const resolved = typeof src === "string" ? toSrc(src.trim()) : src;

    if (failed || resolved === "" || resolved === "/") {
        return <ImagePlaceholder fill={Boolean(props.fill)} alt={props.alt} />;
    }

    return (
        // eslint-disable-next-line jsx-a11y/alt-text -- alt is always passed through props
        <Image
            {...props}
            src={resolved}
            unoptimized={unoptimized ?? (typeof resolved === "string" && !canOptimize(resolved))}
            onError={(e) => {
                setFailed(true);
                onError?.(e);
            }}
        />
    );
}
