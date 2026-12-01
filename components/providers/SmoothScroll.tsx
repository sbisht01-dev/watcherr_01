"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Smoothly handles same-page #hash links (incl. "/#work" while on "/").
 * The fixed-nav offset comes from CSS `scroll-margin-top` on [id], which Lenis
 * honours — same value Next.js uses for cross-page hash navigation.
 */
function HashLinks() {
    const lenis = useLenis();

    useEffect(() => {
        if (!lenis) return;
        const onClick = (e: MouseEvent) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const anchor = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
            if (!anchor || anchor.target === "_blank") return;
            const url = new URL(anchor.href, window.location.href);
            if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
            const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (!target) return;

            e.preventDefault(); // also stops next/link from doing an instant jump
            window.history.pushState(null, "", url.hash);
            // Wait a frame so a closing menu can re-enable scrolling first
            requestAnimationFrame(() => {
                lenis.scrollTo(target, { duration: 1.3 });
                if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true }); // e.g. skip link
            });
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, [lenis]);

    return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, stopInertiaOnNavigate: true }}>
            <HashLinks />
            {children}
        </ReactLenis>
    );
}
