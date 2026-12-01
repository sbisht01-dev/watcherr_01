"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { site } from "@/lib/site";
import TornEdge from "@/components/paper/TornEdge";
import CopyEmail from "@/components/CopyEmail";

const navLinks = [
    { name: "Works", href: "/#work" },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Archive", href: "/archive" },
];

const mail = `mailto:${site.email}?subject=Project%20Inquiry`;

function LogoStamp() {
    return (
        <span className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-card transition-[rotate] duration-700 ease-spring group-hover:-rotate-12">
            <span className="font-display text-[1.45rem] font-bold leading-none">S</span>
            <span className="absolute bottom-[7px] right-[7px] h-2 w-2 rounded-full bg-tomato" />
        </span>
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const lenis = useLenis(({ scroll, direction }) => {
        setScrolled(scroll > 24);
        setHidden(scroll > 320 && direction === 1);
    });

    // Lock scrolling while the menu sheet is open; close it with Escape
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lenis?.start();
        };
    }, [open, lenis]);

    const closeMenu = () => {
        lenis?.start();
        setOpen(false);
    };

    const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

    return (
        <>
            <a
                href="#main"
                className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-card transition-transform focus:translate-y-0"
            >
                Skip to content
            </a>

            <header
                data-hidden={hidden && !open}
                className="fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[translate] duration-500 ease-paper data-[hidden=true]:-translate-y-[calc(100%+72px)] md:px-6 md:pt-4"
            >
                <div
                    className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-[14px] bg-card py-2 pl-2 pr-2 transition-shadow duration-500 [background-image:var(--grain)] md:pl-3 ${scrolled ? "shadow-[var(--shadow-lift)]" : "shadow-[var(--shadow-paper)]"}`}
                >
                    <Link href="/" className="group flex items-center gap-3 rounded-full" aria-label={`${site.name} — home`} onClick={closeMenu}>
                        <LogoStamp />
                        <span className="hidden font-display text-lg font-semibold tracking-tight sm:block">
                            Saurabh<span className="text-tomato">.</span>
                        </span>
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="squiggle-link text-[0.95rem]"
                                aria-current={isActive(link.href) ? "page" : undefined}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a href={mail} className="btn-stamp hidden md:inline-flex">
                            Connect
                            <svg width="12" height="12" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                <path d="M3 12 12 3M5 3h7v7" />
                            </svg>
                        </a>
                        <button
                            type="button"
                            className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink md:hidden"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? "Close menu" : "Open menu"}
                            onClick={() => (open ? closeMenu() : setOpen(true))}
                        >
                            <span aria-hidden="true" className="relative block h-3 w-5">
                                <span className={`absolute left-0 h-[2px] w-full rounded bg-ink transition-[top,rotate] duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                                <span className={`absolute left-0 h-[2px] w-full rounded bg-ink transition-[top,rotate] duration-300 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
                            </span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile menu: a sheet of butter paper that drops down */}
            <div
                id="mobile-menu"
                inert={!open}
                aria-hidden={!open}
                className={`sheet fixed inset-x-0 top-0 z-40 flex h-[88svh] flex-col px-6 pb-10 pt-28 transition-[translate] duration-700 ease-paper md:hidden ${open ? "translate-y-0" : "-translate-y-[118%]"}`}
                style={{ "--sheet": "var(--color-butter)" } as CSSProperties}
            >
                <TornEdge side="bottom" seed={21} />
                <nav aria-label="Mobile" className="flex flex-col gap-2">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                            className="group flex items-baseline gap-4 border-b border-dashed border-ink/25 py-3"
                        >
                            <span className="font-mono text-xs text-ink-mute">0{i + 1}</span>
                            <span className="font-display text-5xl font-semibold tracking-tight transition-colors group-hover:text-tomato-ink">
                                {link.name}
                                <span className="text-tomato">.</span>
                            </span>
                        </Link>
                    ))}
                </nav>
                <div className="mt-auto flex flex-col items-start gap-4">
                    <a href={mail} className="btn-stamp text-base" onClick={closeMenu}>
                        Email me
                        <svg width="12" height="12" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d="M3 12 12 3M5 3h7v7" />
                        </svg>
                    </a>
                    <CopyEmail tone="light" />
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                        {site.availability.label} · {site.availability.window}
                    </p>
                </div>
            </div>
        </>
    );
}
