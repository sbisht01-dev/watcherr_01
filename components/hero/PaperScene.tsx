"use client";

import { useEffect, useRef } from "react";

type NavigatorHints = Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
};

/**
 * Mounts the three.js paper scene once the browser is idle, so it never
 * competes with first paint / LCP. three.js lives in its own lazily-loaded chunk.
 */
export default function PaperScene() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const nav = navigator as NavigatorHints;
        if (nav.connection?.saveData) return; // respect Data Saver

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const lowPower = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;

        let dispose: (() => void) | undefined;
        let cancelled = false;
        const start = () => {
            import("./paperScene")
                .then(({ createPaperScene }) => {
                    if (!cancelled) dispose = createPaperScene(canvas, { reducedMotion, lowPower });
                })
                .catch(() => {
                    /* scene is decorative — fail silently */
                });
        };

        const hasIdle = typeof window.requestIdleCallback === "function";
        const handle = hasIdle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 900);

        return () => {
            cancelled = true;
            if (hasIdle) window.cancelIdleCallback(handle);
            else window.clearTimeout(handle);
            dispose?.();
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="paper-canvas" />;
}
