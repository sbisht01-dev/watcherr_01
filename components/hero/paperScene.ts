/**
 * Floating paper scraps + paper planes, rendered with three.js.
 *
 * Built for low cost on any device:
 *  - 3 draw calls total (instanced scraps, instanced shadows, instanced planes)
 *  - no textures to download: paper grain, ruled lines and torn edges are procedural in the shader
 *  - pauses when off-screen or the tab is hidden, honours prefers-reduced-motion (single still frame)
 *  - adaptive resolution: drops pixel ratio if frames run slow
 */
import {
    BufferGeometry,
    Color,
    DoubleSide,
    Float32BufferAttribute,
    InstancedBufferAttribute,
    InstancedMesh,
    MathUtils,
    Object3D,
    PerspectiveCamera,
    PlaneGeometry,
    Scene,
    ShaderMaterial,
    Vector3,
    WebGLRenderer,
} from "three";

export interface PaperSceneOptions {
    reducedMotion: boolean;
    lowPower: boolean;
}

// Pastel stock (matches the CSS tokens) — a little white + one tomato accent.
const STOCK = ["#ffc9af", "#f5c2d0", "#f8e39b", "#bee3cd", "#bbd5f1", "#d6c8ef", "#fffcf5", "#fffcf5", "#bee3cd", "#ffc9af", "#bbd5f1", "#ec4b28"];
const PLANE_STOCK = ["#fffcf5", "#bbd5f1", "#ffc9af"];

const LIGHT = new Vector3(-0.35, 0.75, 0.6).normalize();
const FOV = 30;
const CAM_Z = 14;
const SHADOW_PLANE_Z = -6.5;

// ── Shaders ────────────────────────────────────────────────────

const NOISE = /* glsl */ `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}`;

const scrapVertex = /* glsl */ `
attribute vec4 aData; // seed, kind, tearMask, flutter
uniform float uTime;
uniform float uGust;
varying vec2 vUv;
varying vec2 vSize;
varying vec3 vNormalW;
varying vec3 vColor;
varying vec4 vData;

void main() {
  vUv = uv;
  vData = aData;
  #ifdef USE_INSTANCING_COLOR
    vColor = instanceColor;
  #else
    vColor = vec3(1.0);
  #endif

  vec3 p = position;
  float seed = aData.x;
  float t = uTime * (0.65 + fract(seed * 13.7) * 0.6) + seed * 6.2831;
  float amp = aData.w * (1.0 + uGust * 2.2);

  // A page lifting at its sides + a soft ripple travelling through it
  float curl = sin(t * 0.9) * 0.24 * amp;
  float rippleArg = p.y * 3.2 + t * 1.6;
  p.z += curl * p.x * p.x * 2.0 + sin(rippleArg) * 0.05 * amp;
  float dzdx = curl * 4.0 * p.x;
  float dzdy = cos(rippleArg) * 0.16 * amp;

  mat4 m = modelMatrix * instanceMatrix;
  vSize = vec2(length(m[0].xyz), length(m[1].xyz));
  mat3 rot = mat3(normalize(m[0].xyz), normalize(m[1].xyz), normalize(m[2].xyz));
  vNormalW = normalize(rot * vec3(-dzdx / vSize.x, -dzdy / vSize.y, 1.0));

  gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
}`;

const scrapFragment = /* glsl */ `
uniform vec3 uLight;
varying vec2 vUv;
varying vec2 vSize;
varying vec3 vNormalW;
varying vec3 vColor;
varying vec4 vData;
${NOISE}

float tear(float along, float s) {
  return vnoise(vec2(along * 9.0, s * 7.0)) * 0.6 + vnoise(vec2(along * 38.0, s * 3.0)) * 0.4;
}
bool bit(float mask, float b) { return mod(floor(mask / b), 2.0) >= 1.0; }

void main() {
  float seed = vData.x;
  float kind = vData.y;
  float mask = vData.z;
  vec2 px = vUv * vSize; // world units across the sheet

  // Torn edges: distance into the paper, minus a fibrous noise profile
  const float depth = 0.11;
  float d = 1e3;
  if (bit(mask, 1.0)) d = min(d, (vSize.y - px.y) - tear(px.x, seed) * depth);
  if (bit(mask, 2.0)) d = min(d, px.y - tear(px.x, seed + 1.3) * depth);
  if (bit(mask, 4.0)) d = min(d, px.x - tear(px.y, seed + 2.1) * depth);
  if (bit(mask, 8.0)) d = min(d, (vSize.x - px.x) - tear(px.y, seed + 3.7) * depth);
  if (d < 0.0) discard;

  vec3 base = vColor;
  float aa = fwidth(px.y) * 1.5;

  if (kind > 0.5 && kind < 1.5) {
    // Ruled notebook paper with a red margin
    float l = abs(fract(px.y / 0.16 + 0.5) - 0.5) * 0.16;
    base = mix(base, vec3(0.27, 0.43, 0.73), (1.0 - smoothstep(0.004, 0.004 + aa, l)) * 0.55);
    float mgn = abs(px.x - 0.2);
    base = mix(base, vec3(0.84, 0.07, 0.02), (1.0 - smoothstep(0.004, 0.004 + aa, mgn)) * 0.6);
  } else if (kind > 1.5 && kind < 2.5) {
    // Graph paper
    vec2 g = abs(fract(px / 0.1 + 0.5) - 0.5) * 0.1;
    float gl = 1.0 - smoothstep(0.003, 0.003 + aa, min(g.x, g.y));
    base = mix(base, vec3(0.33, 0.55, 0.62), gl * 0.35);
  } else if (kind > 2.5) {
    // Sticky note: adhesive band is a touch darker
    base *= mix(1.0, 0.94, smoothstep(0.78, 0.82, vUv.y));
  }

  // Paper tooth
  float g = vnoise(px * 70.0 + seed * 10.0) * 0.6 + vnoise(px * 210.0) * 0.4;
  base *= 0.95 + 0.07 * g;

  // White pulp exposed along torn edges
  float rim = 1.0 - smoothstep(0.0, 0.022, d);
  base = mix(base, vec3(0.96, 0.94, 0.9), rim * 0.85);

  vec3 n = normalize(vNormalW);
  if (!gl_FrontFacing) n = -n;
  float diff = max(dot(n, uLight), 0.0);
  float back = max(dot(-n, uLight), 0.0);
  vec3 col = base * (0.6 + 0.48 * diff) + base * back * 0.12;

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

const shadowVertex = /* glsl */ `
attribute vec2 aShadow; // softness, opacity
varying vec2 vUv;
varying vec2 vShadow;
void main() {
  vUv = uv;
  vShadow = aShadow;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`;

const shadowFragment = /* glsl */ `
varying vec2 vUv;
varying vec2 vShadow;
void main() {
  vec2 q = abs(vUv - 0.5) * 2.0;
  float s = vShadow.x;
  vec2 d = max(q - (1.0 - s), 0.0) / s;
  float a = 1.0 - smoothstep(0.0, 1.0, length(d));
  gl_FragColor = vec4(0.05, 0.03, 0.01, a * a * vShadow.y);
}`;

const planeVertex = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vColor;
void main() {
  #ifdef USE_INSTANCING_COLOR
    vColor = instanceColor;
  #else
    vColor = vec3(1.0);
  #endif
  mat4 m = modelMatrix * instanceMatrix;
  vNormalW = normalize(mat3(m) * normal);
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
}`;

const planeFragment = /* glsl */ `
uniform vec3 uLight;
varying vec3 vNormalW;
varying vec3 vColor;
void main() {
  vec3 n = normalize(vNormalW);
  if (!gl_FrontFacing) n = -n;
  float diff = max(dot(n, uLight), 0.0);
  gl_FragColor = vec4(vColor * (0.55 + 0.5 * diff), 1.0);
  #include <colorspace_fragment>
}`;

// ── Helpers ────────────────────────────────────────────────────

function mulberry32(seed: number) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function paperPlaneGeometry() {
    const N = [0, 0, 1];
    const L = [-0.62, 0.09, -0.55];
    const R = [0.62, 0.09, -0.55];
    const C = [0, 0, -0.5];
    const K = [0, -0.22, -0.5];
    const tris = [N, L, C, N, C, R, N, C, K, N, K, C];
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(tris.flat(), 3));
    geo.computeVertexNormals(); // non-indexed → flat, crisp folds
    return geo;
}

interface Scrap {
    u: number; v: number; z: number;
    w: number; h: number;
    rx: number; ry: number; rz: number;
    phase: number; speed: number;
}

interface Plane {
    cx: number; cy: number; cz: number;
    rx: number; ry: number; rz: number;
    speed: number; phase: number; scale: number;
}

// ── Scene ──────────────────────────────────────────────────────

export function createPaperScene(canvas: HTMLCanvasElement, opts: PaperSceneOptions): () => void {
    const host = canvas.parentElement ?? canvas;
    let width = Math.max(1, host.clientWidth);
    let height = Math.max(1, host.clientHeight);
    const portrait = () => width / height < 0.9;

    let renderer: WebGLRenderer;
    try {
        renderer = new WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !opts.lowPower,
            powerPreference: "low-power",
            stencil: false,
        });
    } catch {
        return () => {}; // no WebGL: the hero is complete without the scene
    }

    let dpr = Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(FOV, width / height, 0.1, 60);
    camera.position.set(0, 0, CAM_Z);
    const tanHalf = Math.tan(MathUtils.degToRad(FOV / 2));

    const rand = mulberry32(20260412);
    const isPortrait = portrait();
    const count = opts.lowPower ? (isPortrait ? 9 : 14) : isPortrait ? 13 : 22;

    // Layout in normalised screen space so it adapts to any aspect ratio.
    const scraps: Scrap[] = [];
    for (let i = 0; i < count; i++) {
        let u: number;
        let v: number;
        let z = MathUtils.lerp(-5, 1.6, rand());
        if (isPortrait) {
            // Phones: frame the text — keep scraps toward top/bottom bands and the edges.
            const band = rand();
            v = band < 0.45 ? MathUtils.lerp(0.74, 0.98, rand()) : band < 0.85 ? MathUtils.lerp(0.02, 0.24, rand()) : rand();
            u = rand();
            if (band >= 0.85) z = MathUtils.lerp(-5, -3, rand()); // middle ones sit far back
        } else {
            // Desktop: text lives on the left, so bias the collage to the right.
            const right = i < count * 0.86;
            u = right ? MathUtils.lerp(0.5, 0.98, Math.pow(rand(), 0.8)) : MathUtils.lerp(0.02, 0.48, rand());
            v = MathUtils.lerp(0.06, 0.94, rand());
            if (!right) z = MathUtils.lerp(-5, -2.8, rand());
        }
        const size = MathUtils.lerp(0.75, 1.55, rand()) * (isPortrait ? 0.8 : 1);
        const aspect = MathUtils.lerp(0.7, 1.35, rand());
        scraps.push({
            u, v, z,
            w: size, h: size * aspect,
            rx: (rand() - 0.5) * 0.9,
            ry: (rand() - 0.5) * 1.1,
            rz: (rand() - 0.5) * 1.4,
            phase: rand() * Math.PI * 2,
            speed: MathUtils.lerp(0.7, 1.3, rand()),
        });
    }

    // Scraps
    const scrapGeo = new PlaneGeometry(1, 1, 10, 10);
    const data = new Float32Array(count * 4);
    const shadowData = new Float32Array(count * 2);
    const scrapMat = new ShaderMaterial({
        vertexShader: scrapVertex,
        fragmentShader: scrapFragment,
        uniforms: { uTime: { value: 0 }, uGust: { value: 0 }, uLight: { value: LIGHT } },
        side: DoubleSide,
    });
    const scrapMesh = new InstancedMesh(scrapGeo, scrapMat, count);
    const color = new Color();
    scraps.forEach((s, i) => {
        const kindRoll = rand();
        const kind = kindRoll < 0.22 ? 1 : kindRoll < 0.34 ? 2 : kindRoll < 0.5 ? 3 : 0;
        // Which edges are torn: 1 top, 2 bottom, 4 left, 8 right
        const tearMask = kind === 3 ? 0 : kind === 1 ? 1 : kind === 2 ? 4 | 8 : [15, 3, 5, 10, 1][Math.floor(rand() * 5)];
        data.set([rand() * 10, kind, tearMask, MathUtils.lerp(0.6, 1.2, rand())], i * 4);
        const hex = kind === 1 || kind === 2 ? "#fffcf5" : STOCK[i % STOCK.length];
        scrapMesh.setColorAt(i, color.set(hex));
        const lift = s.z - SHADOW_PLANE_Z;
        // Higher off the page → softer, fainter shadow
        shadowData.set([MathUtils.clamp(0.4 + lift * 0.06, 0.4, 0.9), MathUtils.clamp(0.2 - lift * 0.014, 0.07, 0.17)], i * 2);
    });
    scrapGeo.setAttribute("aData", new InstancedBufferAttribute(data, 4));
    scrapMesh.frustumCulled = false;
    scene.add(scrapMesh);

    // Soft contact shadows cast onto the page behind
    const shadowGeo = new PlaneGeometry(1, 1);
    shadowGeo.setAttribute("aShadow", new InstancedBufferAttribute(shadowData, 2));
    const shadowMat = new ShaderMaterial({
        vertexShader: shadowVertex,
        fragmentShader: shadowFragment,
        transparent: true,
        depthWrite: false,
    });
    const shadowMesh = new InstancedMesh(shadowGeo, shadowMat, count);
    shadowMesh.frustumCulled = false;
    scene.add(shadowMesh);

    // Paper planes
    const planeCount = isPortrait || opts.lowPower ? 2 : 3;
    const planes: Plane[] = Array.from({ length: planeCount }, (_, i) => ({
        cx: isPortrait ? 0 : MathUtils.lerp(1.5, 4, rand()),
        cy: isPortrait ? (i === 0 ? 2.6 : -2.8) : MathUtils.lerp(-1.5, 1.8, rand()),
        cz: MathUtils.lerp(-1.5, 1, rand()),
        rx: isPortrait ? 1.4 : MathUtils.lerp(2.2, 3.4, rand()),
        ry: MathUtils.lerp(0.4, 0.9, rand()),
        rz: MathUtils.lerp(1.2, 2.4, rand()),
        speed: MathUtils.lerp(0.18, 0.28, rand()) * (i % 2 ? -1 : 1),
        phase: rand() * Math.PI * 2,
        scale: MathUtils.lerp(0.42, 0.6, rand()) * (isPortrait ? 0.75 : 1),
    }));
    const planeGeo = paperPlaneGeometry();
    const planeMat = new ShaderMaterial({
        vertexShader: planeVertex,
        fragmentShader: planeFragment,
        uniforms: { uLight: { value: LIGHT } },
        side: DoubleSide,
    });
    const planeMesh = new InstancedMesh(planeGeo, planeMat, planeCount);
    planes.forEach((_, i) => planeMesh.setColorAt(i, color.set(PLANE_STOCK[i % PLANE_STOCK.length])));
    planeMesh.frustumCulled = false;
    scene.add(planeMesh);

    // ── Per-frame update ───────────────────────────────────────
    const dummy = new Object3D();
    const ahead = new Vector3();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lastX: 0, lastY: 0 };
    let gust = 0;
    let scrollProgress = 0;

    function layout(t: number) {
        const aspect = width / height;
        for (let i = 0; i < count; i++) {
            const s = scraps[i];
            const halfH = tanHalf * (CAM_Z - s.z);
            const halfW = halfH * aspect;
            const depthParallax = 1.4 + (s.z + 5) * 0.45;
            const x = (s.u * 2 - 1) * halfW * 0.92 + Math.sin(t * 0.13 * s.speed + s.phase) * 0.25;
            const y = (s.v * 2 - 1) * halfH * 0.9 + Math.sin(t * 0.35 * s.speed + s.phase) * 0.22 + scrollProgress * depthParallax;
            const rz = s.rz + Math.sin(t * 0.21 * s.speed + s.phase) * 0.14;

            dummy.position.set(x, y, s.z);
            dummy.rotation.set(
                s.rx + Math.sin(t * 0.5 * s.speed + s.phase) * 0.28,
                s.ry + Math.cos(t * 0.4 * s.speed + s.phase) * 0.36,
                rz
            );
            dummy.scale.set(s.w, s.h, 1);
            dummy.updateMatrix();
            scrapMesh.setMatrixAt(i, dummy.matrix);

            // Shadow: projected onto the page plane, offset away from the light
            const lift = s.z - SHADOW_PLANE_Z;
            const spread = 1 + lift * 0.05;
            dummy.position.set(x + lift * 0.1, y - lift * 0.16, SHADOW_PLANE_Z);
            dummy.rotation.set(0, 0, rz);
            dummy.scale.set(s.w * spread + 0.7, s.h * spread * 0.92 + 0.7, 1);
            dummy.updateMatrix();
            shadowMesh.setMatrixAt(i, dummy.matrix);
        }
        scrapMesh.instanceMatrix.needsUpdate = true;
        shadowMesh.instanceMatrix.needsUpdate = true;

        for (let i = 0; i < planeCount; i++) {
            const p = planes[i];
            const a = t * p.speed + p.phase;
            const pos = (angle: number, out: Vector3) =>
                out.set(
                    p.cx + Math.cos(angle) * p.rx,
                    p.cy + Math.sin(angle * 2) * p.ry * 0.5 + scrollProgress * 2.2,
                    p.cz + Math.sin(angle) * p.rz
                );
            pos(a, dummy.position);
            pos(a + 0.05 * Math.sign(p.speed), ahead);
            dummy.scale.setScalar(p.scale);
            dummy.lookAt(ahead);
            dummy.rotateZ(Math.sin(a) * 0.45 * Math.sign(p.speed)); // bank into the turn
            dummy.updateMatrix();
            planeMesh.setMatrixAt(i, dummy.matrix);
        }
        planeMesh.instanceMatrix.needsUpdate = true;
    }

    function render(t: number) {
        scrapMat.uniforms.uTime.value = t;
        scrapMat.uniforms.uGust.value = gust;
        layout(t);
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        camera.position.set(pointer.x * 0.7, pointer.y * 0.45, CAM_Z);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    }

    // ── Loop control ──────────────────────────────────────────
    let raf = 0;
    let running = false;
    let visible = true;
    let time = 0;
    let last = 0;
    let slowFrames = 0;
    let sampled = 0;

    const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
        last = now;
        time += dt;
        gust *= 0.94;

        // Hero sits at the top of the page, so scrollY is enough (no layout read per frame)
        scrollProgress = MathUtils.clamp(window.scrollY / height, 0, 1);

        // Adaptive quality: sustained slow frames → lower the pixel ratio once or twice
        if (dpr > 1 && sampled < 600) {
            sampled++;
            if (dt > 0.024) slowFrames++;
            if (slowFrames > 45) {
                dpr = Math.max(1, dpr - 0.35);
                renderer.setPixelRatio(dpr);
                renderer.setSize(width, height, false);
                slowFrames = 0;
            }
        }
        render(time);
    };

    const start = () => {
        if (running || opts.reducedMotion || !visible || document.hidden) return;
        running = true;
        last = 0;
        raf = requestAnimationFrame(frame);
    };
    const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
    };

    // First still frame (also the only frame with reduced motion)
    render(opts.reducedMotion ? 4 : 0);
    canvas.classList.add("is-ready");

    const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
    });
    io.observe(host);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
        const w = Math.max(1, host.clientWidth);
        const h = Math.max(1, host.clientHeight);
        if (w === width && h === height) return;
        width = w;
        height = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        if (!running) render(time || 4);
    });
    ro.observe(host);

    const onPointer = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
        const speed = Math.hypot(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        gust = Math.min(1, gust + speed * 0.0016);
    };
    const onTap = () => {
        gust = 1;
    };
    if (!opts.reducedMotion) {
        window.addEventListener("pointermove", onPointer, { passive: true });
        host.addEventListener("pointerdown", onTap, { passive: true });
    }

    start();

    return () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pointermove", onPointer);
        host.removeEventListener("pointerdown", onTap);
        scrapGeo.dispose();
        shadowGeo.dispose();
        planeGeo.dispose();
        scrapMat.dispose();
        shadowMat.dispose();
        planeMat.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
    };
}
