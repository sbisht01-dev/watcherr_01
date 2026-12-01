"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/** Copies the email address — for visitors without a mail app set up. */
export default function CopyEmail({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
        } catch {
            // Older browsers / insecure contexts
            const field = document.createElement("textarea");
            field.value = site.email;
            document.body.appendChild(field);
            field.select();
            document.execCommand("copy");
            field.remove();
        }
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2200);
    };

    const colors =
        tone === "dark"
            ? "border-paper/25 text-paper hover:border-peach hover:text-peach"
            : "border-ink/30 text-ink hover:border-tomato-ink hover:text-tomato-ink";

    return (
        <button
            type="button"
            onClick={copy}
            className={`group inline-flex max-w-full items-center gap-3 rounded-full border-2 border-dashed px-4 py-2.5 text-left transition-colors duration-300 ${colors} ${className}`}
        >
            <span className="truncate font-mono text-[13px] tracking-wide">{site.email}</span>
            <span className="shrink-0 font-hand text-xl leading-none">{copied ? "copied!" : "copy"}</span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                {copied ? <path d="M4 12l5 5L20 6" /> : <path d="M9 9h10v12H9zM5 15H4V3h11v1" />}
            </svg>
            <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard" : "Copy email address"}
            </span>
        </button>
    );
}
