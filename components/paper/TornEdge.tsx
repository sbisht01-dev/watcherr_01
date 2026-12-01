import type { CSSProperties } from "react";
import { tornEdgeMasks } from "./torn";

interface TornEdgeProps {
    side?: "top" | "bottom";
    seed?: number;
    /** Colour of the exposed paper pulp along the tear */
    rim?: string;
    height?: string;
}

/**
 * Decorative torn edge for a `.sheet` section. Inherits the sheet colour via --sheet.
 * Place it as a direct child of the section.
 */
export default function TornEdge({ side = "top", seed = 1, rim, height }: TornEdgeProps) {
    const masks = tornEdgeMasks(seed, side);
    const style = {
        "--rim": masks.rim,
        "--fill": masks.fill,
        ...(rim ? { "--rim-color": rim } : null),
        ...(height ? { "--torn-h": height } : null),
    } as CSSProperties;

    return (
        <div aria-hidden="true" className="torn" data-side={side} style={style}>
            <span className="torn-rim" />
            <span className="torn-fill" />
        </div>
    );
}
