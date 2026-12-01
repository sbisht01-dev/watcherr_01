// Renders the optional parts of a project page: quick facts, results, and the
// `sections` list from content/projects/<slug>.ts. Anything left out (or empty)
// simply isn't rendered, so a project can be as short or as long as you like.
//
// To add a NEW kind of block:
//   1. add its shape to `ProjectBlock` in content/projects/types.ts
//   2. add a `case` for it in <Block> below (and in blockHasContent)
import type { CSSProperties, ReactNode } from "react";
import type { Project, ProjectBlock, ProjectImage } from "@/content/projects";
import PaperImage from "@/components/paper/PaperImage";
import { hasText, paragraphs, toSrc } from "@/lib/content";

const tapes = ["var(--color-butter)", "var(--color-blush)", "var(--color-mint)", "var(--color-sky)", "var(--color-lilac)"];
const tilts = ["-0.7deg", "0.6deg", "-0.4deg", "0.8deg"];
const widths = { full: "max-w-6xl", wide: "max-w-5xl", medium: "max-w-3xl" } as const;
const aspects = { "16/9": "aspect-video", "4/3": "aspect-[4/3]", "1/1": "aspect-square", "9/16": "aspect-[9/16] max-w-sm mx-auto" } as const;

/* ── Shared pieces ──────────────────────────────────────────── */

/** A taped "photo print" frame around any media */
function Frame({ children, caption, i = 0 }: { children: ReactNode; caption?: string; i?: number }) {
    return (
        <figure className="print pb-3" style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}>
            <span aria-hidden="true" className="tape -top-3 left-8 -rotate-6" style={{ "--tape": tapes[i % tapes.length] } as CSSProperties} />
            {children}
            {caption?.trim() && <figcaption className="px-2 pt-3 font-hand text-xl text-ink-soft md:text-2xl">{caption}</figcaption>}
        </figure>
    );
}

/**
 * An image in a print frame.
 * fit: "natural" = full image at any height (long website screenshots show in full)
 *      "capped"  = natural, but very tall images are cropped to 75% of the screen height
 *      "tile"    = uniform 4:3 crop (galleries)
 */
function PrintImage({ image, sizes, i = 0, fit = "natural" }: { image: ProjectImage; sizes: string; i?: number; fit?: "natural" | "capped" | "tile" }) {
    return (
        <Frame caption={image.caption} i={i}>
            {fit === "tile" ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                    <PaperImage src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
                </div>
            ) : (
                <PaperImage
                    src={image.src}
                    alt={image.alt}
                    width={1600}
                    height={1000}
                    sizes={sizes}
                    className={`h-auto w-full bg-paper-deep ${fit === "capped" ? "max-h-[75svh] object-cover" : ""}`}
                />
            )}
        </Frame>
    );
}

function Paragraphs({ body }: { body: string | string[] }) {
    return (
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft md:text-xl">
            {paragraphs(body).map((p, i) => (
                <p key={i}>{p}</p>
            ))}
        </div>
    );
}

const filled = (img: ProjectImage) => Boolean(img.src.trim());

/* ── Blocks ─────────────────────────────────────────────────── */

/** Whether a block has anything to show */
export function blockHasContent(block: ProjectBlock) {
    switch (block.type) {
        case "text":
            return hasText(block.body);
        case "image":
            return filled(block.image);
        case "gallery":
            return block.images.some(filled);
        case "split":
            return filled(block.image) || hasText(block.body);
        case "quote":
            return Boolean(block.text.trim());
        case "video":
            return Boolean(block.src.trim());
        case "embed":
            return Boolean(block.url.trim());
    }
}

function Block({ block, i }: { block: ProjectBlock; i: number }) {
    if (!blockHasContent(block)) return null;

    switch (block.type) {
        // Heading on the left, paragraphs on the right
        case "text":
            return (
                <div data-reveal className="grid gap-6 md:grid-cols-12">
                    {block.heading?.trim() && <h3 className="font-display text-3xl font-semibold md:col-span-4 md:text-4xl">{block.heading}</h3>}
                    <div className={block.heading?.trim() ? "md:col-span-8" : "max-w-3xl md:col-span-12"}>
                        <Paragraphs body={block.body} />
                    </div>
                </div>
            );

        // One big uncropped image
        case "image":
            return (
                <div data-reveal className={`mx-auto w-full ${widths[block.size ?? "full"]}`}>
                    <PrintImage image={block.image} sizes="(min-width: 1152px) 1132px, 96vw" i={i} />
                </div>
            );

        // 2–3 images in a row, cropped to 4:3
        case "gallery":
            return (
                <div data-reveal className={`grid grid-cols-1 gap-10 ${block.columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                    {block.images.filter(filled).map((img, j) => (
                        <PrintImage key={j} image={img} sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" i={i + j} fit="tile" />
                    ))}
                </div>
            );

        // Image beside text
        case "split": {
            const image = filled(block.image) ? <PrintImage image={block.image} sizes="(min-width: 768px) 46vw, 92vw" i={i} fit="capped" /> : null;
            const text = hasText(block.body) ? (
                <div>
                    {block.heading?.trim() && <h3 className="mb-5 font-display text-3xl font-semibold md:text-4xl">{block.heading}</h3>}
                    <Paragraphs body={block.body} />
                </div>
            ) : null;
            const imageFirst = block.imageSide !== "right";
            return (
                <div data-reveal className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                    {imageFirst ? image : text}
                    {imageFirst ? text : image}
                </div>
            );
        }

        // Testimonial / key insight on a sticky note
        case "quote":
            return (
                <div data-reveal className="mx-auto w-full max-w-3xl">
                    <blockquote className="sticky-note px-8 py-10 md:px-14" style={{ "--note": "var(--color-butter)", "--tilt": "-1.2deg" } as CSSProperties}>
                        <span aria-hidden="true" className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" style={{ "--tape": "var(--color-sky)" } as CSSProperties} />
                        <p className="font-display text-2xl font-medium italic leading-snug md:text-4xl">“{block.text}”</p>
                        {block.by?.trim() && <footer className="mt-6 font-hand text-2xl text-ink-soft">— {block.by}</footer>}
                    </blockquote>
                </div>
            );

        // .mp4 — autoplay = silent loop (prototype recordings), otherwise with controls
        case "video":
            return (
                <div data-reveal className="mx-auto w-full max-w-5xl">
                    <Frame caption={block.caption} i={i}>
                        <video
                            src={toSrc(block.src)}
                            poster={block.poster ? toSrc(block.poster) : undefined}
                            className="h-auto w-full bg-paper-deep"
                            {...(block.autoplay ? { autoPlay: true, muted: true, loop: true, playsInline: true, preload: "metadata" } : { controls: true, preload: "none" })}
                        />
                    </Frame>
                </div>
            );

        // Figma prototype / YouTube — loads only when scrolled near
        case "embed":
            return (
                <div data-reveal className="mx-auto w-full max-w-5xl">
                    <Frame i={i}>
                        <div className={`relative w-full overflow-hidden bg-paper-deep ${aspects[block.aspect ?? "16/9"]}`}>
                            <iframe src={block.url} title={block.title} loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
                        </div>
                    </Frame>
                </div>
            );
    }
}

/** The `sections` list, in order */
export function ProjectSections({ project }: { project: Project }) {
    return (
        <>
            {(project.sections ?? []).map((block, i) => (
                <Block key={i} block={block} i={i} />
            ))}
        </>
    );
}

/** Role / timeline / team / tools strip under the title */
export function ProjectFacts({ project }: { project: Project }) {
    const f = project.facts ?? {};
    const items = [
        { label: "Role", value: f.role },
        { label: "Timeline", value: f.timeline },
        { label: "Team", value: f.team },
    ].filter((item) => item.value?.trim());
    const tools = (f.tools ?? []).filter((t) => t.trim());
    if (items.length === 0 && tools.length === 0) return null;

    return (
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-t border-dashed border-ink/25 pt-8">
            {items.map((item) => (
                <div key={item.label}>
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-mute">{item.label}</dt>
                    <dd className="mt-1.5 font-display text-xl font-semibold">{item.value}</dd>
                </div>
            ))}
            {tools.length > 0 && (
                <div>
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-mute">Tools</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                        {tools.map((tool, i) => (
                            <span key={tool} className="paper-tag" style={{ "--tag": tapes[i % tapes.length] } as CSSProperties}>
                                {tool}
                            </span>
                        ))}
                    </dd>
                </div>
            )}
        </dl>
    );
}

/** Outcome numbers as ticket stubs */
export function ProjectResults({ project }: { project: Project }) {
    const results = (project.results ?? []).filter((r) => r.value.trim());
    if (results.length === 0) return null;

    return (
        <div data-reveal>
            <p className="kicker">Outcome</p>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
                The <span className="italic text-tomato-ink">Results.</span>
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {results.map((r, i) => (
                    <li key={i} className="scrap-shadow" style={{ rotate: tilts[i % tilts.length] }}>
                        <div className="ticket h-full px-6 py-6">
                            <p className="font-display text-5xl font-semibold leading-none text-tomato-ink">{r.value}</p>
                            <p className="mt-3 border-t border-dashed border-ink/25 pt-3 text-sm text-ink-soft">{r.label}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
