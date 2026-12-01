// ─────────────────────────────────────────────────────────────
//  PROJECT LIST — the order here is the order on the site
//  (home "Selected Works", the UI Vault, and "Next Project" links).
//
//  To add a project:
//    1. copy _template.ts (or any project file) → my-project.ts and edit it
//    2. import it below and add it to the list
// ─────────────────────────────────────────────────────────────
import type { Project } from "./types";

import geeomSecurities from "./geeom-securities";
import chirpy from "./chirpy";
import brandSystem from "./brand-system";
import ecommerceWeb from "./ecommerce-web";
import glassmorphismStudy from "./glassmorphism-study";
import cryptoWalletConcept from "./crypto-wallet-concept";
import brutalistWeb from "./brutalist-web";

const allProjects: Project[] = [
    geeomSecurities,
    chirpy,
    brandSystem,
    ecommerceWeb,
    glassmorphismStudy,
    cryptoWalletConcept,
    brutalistWeb,
];

// ── Everything below is wiring; you shouldn't need to edit it ──

export type { Project, ProjectBlock, ProjectImage } from "./types";

const isDev = process.env.NODE_ENV === "development";

// Catch copy-paste mistakes early (shows as a build error)
const seen = new Set<string>();
for (const p of allProjects) {
    if (seen.has(p.slug)) throw new Error(`Two projects use the slug "${p.slug}" — slugs must be unique (content/projects).`);
    seen.add(p.slug);
}

/** Published projects (+ drafts while developing) */
export const projects = allProjects.filter((p) => isDev || !p.draft);
export const homeProjects = projects.filter((p) => p.listing === "home");
export const vaultProjects = projects.filter((p) => p.listing === "vault");

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}

/** Next listed project, wrapping around (hidden pages link back into the list) */
export function getNextProject(slug: string) {
    const listed = projects.filter((p) => p.listing !== "hidden");
    const i = listed.findIndex((p) => p.slug === slug);
    return listed[(i + 1) % listed.length];
}
