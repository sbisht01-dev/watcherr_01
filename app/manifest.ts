import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${site.name} — Portfolio`,
        short_name: site.shortName,
        description: site.description,
        start_url: "/",
        display: "browser",
        background_color: site.themeColor,
        theme_color: site.themeColor,
        icons: [{ src: "/icon.png", type: "image/png", sizes: "64x64" }],
    };
}
