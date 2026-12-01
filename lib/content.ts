// Small helpers used when rendering project content (content/projects).

/** True when a string / string[] actually has text in it */
export const hasText = (value?: string | string[]) =>
    Array.isArray(value) ? value.some((v) => v.trim() !== "") : Boolean(value?.trim());

export const paragraphs = (value: string | string[]) => (Array.isArray(value) ? value : [value]).filter((v) => v.trim() !== "");

/**
 * Remote hosts that next/image may optimise — keep in sync with images.remotePatterns
 * in next.config.ts. Images from any other host are shown unoptimised instead of failing.
 */
export const optimizedImageHosts = ["images.unsplash.com"];

export function canOptimize(src: string) {
    if (src.startsWith("/")) return true;
    try {
        return optimizedImageHosts.includes(new URL(src).hostname);
    } catch {
        return false;
    }
}

/** next/image needs root-relative paths for local files */
export const toSrc = (src: string) => (src.startsWith("/") || /^https?:\/\//.test(src) ? src : `/${src}`);
