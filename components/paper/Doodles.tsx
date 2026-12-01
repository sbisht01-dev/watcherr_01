// Hand-drawn SVG marks. All decorative (aria-hidden). Paths use pathLength="1"
// so the `.draw` / `.draw-now` classes can animate them being drawn.

type DoodleProps = { className?: string; strokeWidth?: number };

export function Scribble({ className, strokeWidth = 5 }: DoodleProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 300 24" fill="none" preserveAspectRatio="none" className={className}>
            <path
                pathLength={1}
                d="M4 15c38-9 78-10 118-6 30 3 58 5 92-1 26-4 50-6 82-2M30 20c46-5 98-6 150-3"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function CurlyArrow({ className, strokeWidth = 2.5 }: DoodleProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 120 80" fill="none" className={className}>
            <path
                pathLength={1}
                d="M6 10c22-6 46 2 52 18 5 14-8 24-18 17-9-7 2-22 18-22 22 0 40 16 52 38m0 0l-2-15m2 15l-14-5"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function Viewfinder({ className, strokeWidth = 4 }: DoodleProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 200 100" fill="none" preserveAspectRatio="none" className={className}>
            <path
                pathLength={1}
                d="M4 28V6h26M170 5h25v24M196 72v23h-26M30 96H5V71"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
}

export function Sparkle({ className, strokeWidth = 2.5 }: DoodleProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className={className}>
            <path
                pathLength={1}
                d="M20 3c1 9 4 14 17 17-13 2-16 7-17 17-2-10-5-15-17-17 12-3 15-8 17-17z"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function Circle({ className, strokeWidth = 3 }: DoodleProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 200 80" fill="none" preserveAspectRatio="none" className={className}>
            <path
                pathLength={1}
                d="M120 8C70 2 14 12 8 38c-6 26 58 38 112 34 50-4 76-20 72-38-4-20-56-30-118-24"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
}

export function PaperPlane({ className }: { className?: string }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 64 48" className={className}>
            <path d="M2 22 62 2 40 46 30 30z" fill="#fffcf5" stroke="#1f1c18" strokeWidth="2" strokeLinejoin="round" />
            <path d="M62 2 30 30l-4 14 14-14" fill="#e9dfcc" stroke="#1f1c18" strokeWidth="2" strokeLinejoin="round" />
        </svg>
    );
}

export function Envelope({ className }: { className?: string }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 64 44" fill="none" className={className}>
            <rect x="2" y="2" width="60" height="40" rx="3" fill="#fffcf5" stroke="currentColor" strokeWidth="2.5" />
            <path d="M3 4l29 22L61 4" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
    );
}
