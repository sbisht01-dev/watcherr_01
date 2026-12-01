import type { CSSProperties, JSX } from "react";
import { site } from "@/lib/site";
import TornEdge from "@/components/paper/TornEdge";
import { Envelope, PaperPlane, Scribble } from "@/components/paper/Doodles";
import CopyEmail from "@/components/CopyEmail";

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const icons: Record<string, () => JSX.Element> ={ LinkedIn: LinkedinIcon, GitHub: GithubIcon, Instagram: InstagramIcon };
const chipColors = ["var(--color-sky)", "var(--color-butter)", "var(--color-blush)"];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            id="contact"
            className="sheet sheet-dark px-5 pb-10 pt-28 text-paper md:px-10 md:pt-36"
            style={{ "--sheet": "var(--color-charcoal)", "--rim-color": "#3a3631" } as CSSProperties}
        >
            <TornEdge side="top" seed={7} />

            <div className="mx-auto max-w-7xl">
                {/* Call to action */}
                <div className="flex flex-col items-start justify-between gap-16 md:flex-row md:items-end">
                    <div data-reveal className="max-w-3xl">
                        <h2 className="font-display text-[clamp(3.25rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.04em]">
                            Have a{" "}
                            <span className="relative inline-block italic text-peach">
                                Vision?
                                <Scribble className="draw absolute -bottom-1 left-0 h-3 w-full text-tomato" strokeWidth={4} />
                            </span>
                            <br />
                            Let&apos;s Build It.
                        </h2>
                        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
                            <span className="font-hand text-2xl text-paper/70">or copy my email →</span>
                            <CopyEmail tone="dark" />
                        </div>
                    </div>

                    <div data-reveal="drop" style={{ "--d": "0.15s" } as CSSProperties}>
                        <a
                            href={`mailto:${site.email}`}
                            className="group relative block w-fit rotate-[4deg] transition-[rotate,translate] duration-700 ease-spring hover:-translate-y-2 hover:rotate-[-3deg]"
                            aria-label={`Get in touch — email ${site.email}`}
                        >
                            <span className="scrap-shadow block">
                                <span className="stamp h-56 w-44 md:h-64 md:w-52" style={{ "--stamp": "var(--color-peach)" } as CSSProperties}>
                                    <span className="flex h-full w-full flex-col items-center justify-between border border-ink/25 px-3 py-4 text-ink">
                                        <span className="self-start font-mono text-[10px] font-bold uppercase tracking-[0.2em]">IN · ₹5</span>
                                        <Envelope className="h-16 w-20 text-ink transition-[translate] duration-500 group-hover:-translate-y-1" />
                                        <span className="text-center font-display text-2xl font-semibold italic leading-none md:text-3xl">
                                            Get In
                                            <br />
                                            Touch
                                        </span>
                                    </span>
                                </span>
                            </span>
                            {/* Postmark */}
                            <svg aria-hidden="true" viewBox="0 0 120 60" className="absolute -left-14 top-6 h-16 w-32 text-ink/50 mix-blend-multiply" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="30" cy="30" r="24" />
                                <circle cx="30" cy="30" r="18" strokeDasharray="3 3" />
                                <path d="M58 18c8-4 14 4 22 0s14-4 22 0 12 4 16 0M58 30c8-4 14 4 22 0s14-4 22 0 12 4 16 0M58 42c8-4 14 4 22 0s14-4 22 0 12 4 16 0" />
                            </svg>
                            <PaperPlane className="pointer-events-none absolute -right-8 -top-8 h-12 w-16 opacity-0 group-hover:animate-[fly_1.1s_var(--ease-paper)_forwards]" />
                        </a>
                    </div>
                </div>

                {/* Info */}
                <div className="mt-24 grid grid-cols-1 gap-14 border-t border-dashed border-paper/20 pt-14 md:mt-32 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/65">Connect</p>
                        <ul className="mt-7 flex gap-4">
                            {site.socials.map((social, i) => {
                                const Icon = icons[social.name];
                                return (
                                    <li key={social.name}>
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer me"
                                            aria-label={`${social.name} (opens in a new tab)`}
                                            className="grid h-14 w-14 place-items-center rounded-full text-ink transition-[translate,rotate] duration-500 ease-spring [background-image:var(--grain)] hover:-translate-y-1 hover:rotate-[-8deg]"
                                            style={{ backgroundColor: chipColors[i % chipColors.length] }}
                                        >
                                            {Icon ? <Icon /> : social.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/65">Availability</p>
                        <p className="mt-7 flex items-center gap-3 text-base">
                            <span
                                className={`inline-block h-2.5 w-2.5 rounded-full ${site.availability.open ? "pulse-dot bg-[#3fbf6e]" : "bg-paper/40"}`}
                                aria-hidden="true"
                            />
                            {site.availability.label}
                        </p>
                        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-paper/65">{site.availability.window}</p>
                    </div>

                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/65">Location</p>
                        <address className="mt-7 text-base not-italic leading-relaxed">
                            Ghaziabad, India
                            <br />
                            <span className="font-mono text-xs uppercase tracking-widest text-paper/65">GMT +5:30</span>
                        </address>
                    </div>
                </div>

                {/* Legal */}
                <div className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-paper/10 pt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/55 md:flex-row">
                    <p>© {currentYear} {site.name}. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        Built with
                        <span className="font-hand text-lg normal-case tracking-normal text-peach">Next.js &amp; Three.js</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
