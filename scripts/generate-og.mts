/**
 * Renders the paper-collage Open Graph cards to static PNGs in public/og/.
 *
 *   npm run og            (re-run after adding or renaming a project)
 *
 * Uses a local Chrome/Chromium in headless mode — no build-time image rendering,
 * so deploys stay fast and nothing can crash at request time.
 * Set CHROME_PATH if Chrome isn't on your PATH.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = resolve(import.meta.dirname, "../public/og");
const CONTENT = resolve(import.meta.dirname, "../content/projects");

// Every project file in content/projects (skips the template, types and index)
type ProjectFile = { slug: string; title: string; summary: string; draft?: boolean };
const projects: ProjectFile[] = [];
for (const file of readdirSync(CONTENT).sort()) {
    if (!file.endsWith(".ts") || file.startsWith("_") || ["types.ts", "index.ts"].includes(file)) continue;
    const mod = await import(pathToFileURL(join(CONTENT, file)).href);
    if (!mod.default?.draft) projects.push(mod.default);
}
const candidates = [process.env.CHROME_PATH, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean) as string[];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function card({ eyebrow, title, subtitle, note }: { eyebrow: string; title: string; subtitle: string; note: string }) {
    const big = title.length > 16;
    return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Fraunces:ital,opsz,wght,SOFT@0,9..144,600,100;1,9..144,600,100&family=Bricolage+Grotesque:wght@500&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;background:#f4eee2;color:#1f1c18;font-family:"Bricolage Grotesque",sans-serif;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .16 0 0 0 0 .11 .42 0 0 0 -.16'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3C/svg%3E")}
.s{position:absolute;box-shadow:0 2px 2px rgba(40,30,20,.08),0 22px 30px -16px rgba(40,30,20,.5)}
.torn{clip-path:polygon(0 3%,6% 0,13% 4%,21% 1%,30% 5%,41% 0,52% 4%,63% 1%,74% 5%,86% 0,94% 4%,100% 1%,100% 100%,0 100%)}
.lined{background:#fffcf5 repeating-linear-gradient(180deg,transparent 0 27px,rgba(110,145,200,.35) 27px 28px);}
.lined::after{content:"";position:absolute;left:44px;top:0;bottom:0;width:2px;background:rgba(236,75,40,.5)}
.tape{position:absolute;height:34px;background:rgba(248,227,155,.85);clip-path:polygon(0 10%,3% 0,97% 0,100% 12%,97% 30%,100% 50%,97% 70%,100% 88%,97% 100%,3% 100%,0 88%,3% 70%,0 50%,3% 30%)}
.text{position:absolute;left:84px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}
.eyebrow{display:flex;align-items:center;gap:16px;font:600 20px/1 ui-monospace,Menlo,monospace;letter-spacing:.24em;text-transform:uppercase;color:#48423a}
.eyebrow:before{content:"";width:40px;height:4px;border-radius:4px;background:#ec4b28}
h1{font-family:Fraunces,serif;font-variation-settings:"SOFT" 100;font-weight:600;font-size:${big ? 86 : 112}px;line-height:.92;letter-spacing:-.04em;margin-top:26px}
h1 span{color:#ec4b28}
p{font-size:28px;line-height:1.35;color:#48423a;margin-top:26px;max-width:600px}
.note{position:absolute;font-family:Caveat,cursive;font-size:40px;color:#b5361a;transform:rotate(-6deg)}
.stamp{position:absolute;right:70px;bottom:56px;width:92px;height:92px;border-radius:50%;border:3px solid #1f1c18;display:grid;place-items:center;
 font:700 46px/1 Fraunces,serif;background:#fffcf5;transform:rotate(-10deg)}
.stamp i{position:absolute;right:16px;bottom:16px;width:12px;height:12px;border-radius:50%;background:#ec4b28}
</style></head><body>
<div class="s torn" style="left:780px;top:70px;width:270px;height:330px;background:#ffc9af;transform:rotate(-8deg)"></div>
<div class="s lined" style="left:930px;top:240px;width:230px;height:270px;transform:rotate(9deg)"></div>
<div class="s" style="left:735px;top:350px;width:200px;height:200px;background:#f8e39b;transform:rotate(4deg)"></div>
<div class="s torn" style="left:1015px;top:36px;width:150px;height:180px;background:#d6c8ef;transform:rotate(14deg)"></div>
<div class="s" style="left:880px;top:470px;width:210px;height:150px;background:#bee3cd;transform:rotate(-5deg)"></div>
<div class="tape" style="left:850px;top:50px;width:120px;transform:rotate(-7deg)"></div>
<div class="tape" style="left:990px;top:228px;width:96px;background:rgba(187,213,241,.9);transform:rotate(18deg)"></div>
<div class="text">
 <div class="eyebrow">${esc(eyebrow)}</div>
 <h1>${esc(title)}<span>.</span></h1>
 <p>${esc(subtitle)}</p>
</div>
<div class="note" style="left:770px;top:20px">${esc(note)}</div>
<div class="stamp">S<i></i></div>
</body></html>`;
}

function findChrome() {
    for (const c of candidates) {
        try {
            execFileSync(c, ["--version"], { stdio: "ignore" });
            return c;
        } catch {
            /* try next */
        }
    }
    throw new Error("Chrome/Chromium not found. Set CHROME_PATH=/path/to/chrome");
}

const chrome = findChrome();
const tmp = mkdtempSync(join(tmpdir(), "og-"));
mkdirSync(OUT, { recursive: true });

const cards = [
    {
        file: "default.png",
        eyebrow: "Portfolio · Ghaziabad, IN",
        title: "Saurabh Bisht",
        subtitle: "UI/UX Designer — interfaces, product redesigns & design systems.",
        note: "hello! ↓",
    },
    ...projects.map((p) => ({
        file: `work-${p.slug}.png`,
        eyebrow: "Case study · Saurabh Bisht",
        title: p.title,
        subtitle: p.summary.length > 120 ? `${p.summary.slice(0, 117).trimEnd()}…` : p.summary,
        note: "selected work",
    })),
];

for (const c of cards) {
    const html = join(tmp, `${c.file}.html`);
    writeFileSync(html, card(c));
    const out = join(OUT, c.file);
    execFileSync(chrome, [
        "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
        "--window-size=1200,630", "--virtual-time-budget=6000", `--screenshot=${out}`, pathToFileURL(html).href,
    ], { stdio: "ignore" });
    if (!existsSync(out)) throw new Error(`Failed to render ${c.file}`);
    console.log("✓", `public/og/${c.file}`);
}

rmSync(tmp, { recursive: true, force: true });
