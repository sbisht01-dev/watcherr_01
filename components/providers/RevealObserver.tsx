"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One shared IntersectionObserver for every [data-reveal] element on the page.
 * Server components only need the attribute — no per-element JS.
 */
export default function RevealObserver() {
    const pathname = usePathname();

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
        if (!("IntersectionObserver" in window)) {
            elements.forEach((el) => el.classList.add("is-in"));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add("is-in");
                    io.unobserve(entry.target);
                }
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
        );
        elements.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [pathname]);

    return null;
}
