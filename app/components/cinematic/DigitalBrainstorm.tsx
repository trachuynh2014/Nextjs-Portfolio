"use client";

import { MutableRefObject, useEffect, useRef } from "react";

// three is loaded lazily at runtime (inside the effect) rather than imported
// statically, so nothing three-related enters the server/prerender webpack
// graph — Next 13.4.7 fails to prerender when three is in a dynamic import.
type ThreeModule = typeof import("three");

interface DigitalBrainstormProps {
  /** 0→1 scroll progress across the cinematic, driven by the parent's
   * ScrollTrigger. Read every frame in the RAF loop. */
  progressRef: MutableRefObject<number>;
}

const POINT_COUNT = 12000;
const DIGIT_COUNT = 300;

// deterministic PRNG so the cloud is identical every mount
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WORLD_W = 46; // world width the sampled shapes span

/**
 * Core sampler: draw something to an offscreen canvas, then scatter
 * POINT_COUNT points across its opaque pixels, mapped into world space.
 * `depth` adds a little z volume. Shared by the text and emoji samplers.
 */
function samplePixels(
  W: number,
  H: number,
  worldW: number,
  depth: number,
  rand: () => number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  // when true, concentrate points on bright pixels so darker interior detail
  // (e.g. the brain's sulci) is carved out as visible channels
  lumaWeight = false,
): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  draw(ctx);

  const data = ctx.getImageData(0, 0, W, H).data;
  const opaque: number[] = [];
  const lum: number[] = [];
  for (let i = 0; i < W * H; i++) {
    // test the alpha channel so it works for both b/w text and color emoji
    if (data[i * 4 + 3] > 40) {
      opaque.push(i);
      lum.push(
        (0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2]) /
          255,
      );
    }
  }

  const out = new Float32Array(POINT_COUNT * 3);
  const worldH = (worldW * H) / W;
  for (let i = 0; i < POINT_COUNT; i++) {
    let x: number, y: number;
    if (opaque.length) {
      let pick = (rand() * opaque.length) | 0;
      if (lumaWeight) {
        // rejection sampling: bright pixels win more often, but a floor keeps
        // the full silhouette populated
        for (let tries = 0; tries < 6; tries++) {
          if (rand() < 0.15 + 0.85 * lum[pick]) break;
          pick = (rand() * opaque.length) | 0;
        }
      }
      const idx = opaque[pick];
      const px = idx % W;
      const py = (idx / W) | 0;
      x = (px / W - 0.5) * worldW + (rand() - 0.5) * 0.4;
      y = -(py / H - 0.5) * worldH + (rand() - 0.5) * 0.4;
    } else {
      x = (rand() - 0.5) * worldW;
      y = (rand() - 0.5) * worldH;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (rand() - 0.5) * depth;
  }
  return out;
}

/** Sample points from the letterforms of a rendered string. */
function sampleText(text: string, rand: () => number): Float32Array {
  return samplePixels(640, 200, WORLD_W, 4, rand, (ctx) => {
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let font = 150;
    do {
      ctx.font = `700 ${font}px "IBM Plex Mono", monospace`;
      if (ctx.measureText(text).width <= 640 * 0.92) break;
      font -= 6;
    } while (font > 20);
    ctx.fillText(text, 320, 100);
  });
}

/**
 * Procedurally sculpts a 3D brain using volumetric math and rejection sampling.
 * This guarantees a perfect, identical 3D shape across all devices, complete
 * with two hemispheres, a central cleft, and surface folds.
 */
function sampleBrain(rand: () => number): Float32Array {
  const out = new Float32Array(POINT_COUNT * 3);
  let count = 0;

  // World bounds scaled to match the original layout dimensions
  const scaleX = 22; // Length (front to back)
  const scaleY = 16; // Height (top to bottom)
  const scaleZ = 16; // Width (left to right hemispheres)

  while (count < POINT_COUNT) {
    // Generate a random point in a normalized 3D bounding box
    const x = (rand() - 0.5) * 2; // -1 to 1
    const y = (rand() - 0.5) * 2; // -1 to 1
    const z = (rand() - 0.5) * 2; // -1 to 1

    // 1. Base Brain Ellipsoid (Side Profile)
    // Shift center slightly, and curve the bottom up at the edges to mimic the base of the brain
    const xMod = x - 0.05;
    const yMod = y + x * x * 0.3;

    // 2. Hemispheres (Z axis)
    // Offset the centers of the left and right hemispheres
    const cz = z > 0 ? 0.35 : -0.35;
    const dz = (z - cz) / 0.65;

    // Base structural distance (ellipsoid equation)
    const dist =
      (xMod * xMod) / (1.1 * 1.1) + (yMod * yMod) / (0.85 * 0.85) + dz * dz;

    // 3. Longitudinal Fissure (Cleft between hemispheres)
    // Forces the volume to dip inward dramatically near Z = 0
    const cleft = Math.exp(-Math.pow(z / 0.08, 2)) * 0.6;

    // 4. Gyri / Sulci (Surface Folds)
    // 3D high-frequency sine waves to create brain-like wrinkles
    const folds =
      (Math.sin(x * 22) * Math.cos(y * 22) +
        Math.sin(y * 22) * Math.cos(z * 22) +
        Math.sin(z * 22) * Math.cos(x * 22)) *
      0.06;

    // Check if the point is inside our sculpted volume
    if (dist + cleft + folds < 1.0) {
      // Hollow out the center so points cluster near the surface.
      // This creates a much denser, clearer silhouette rather than a solid blob.
      if (dist > 0.4 + rand() * 0.3) {
        out[count * 3] = x * scaleX;
        out[count * 3 + 1] = y * scaleY;
        out[count * 3 + 2] = z * scaleZ;
        count++;
      }
    }
  }
  return out;
}

// Overall size of the loaded anatomical brain in world units (half-extent of
// its longest axis). Tune to taste; ~18 ≈ 36 wide.
const BRAIN_SCALE = 18;

/**
 * Load the pre-baked anatomical brain point cloud (`public/brain-points.bin`,
 * sampled from a 98k-vertex mesh, normalized to [-1,1]). Remaps the mesh axes
 * so its recognizable side profile (length × height) faces the camera, with
 * width along z so the slow rotation reveals the two hemispheres. Resampled to
 * exactly POINT_COUNT so it aligns with the name/scatter buffers.
 */
async function loadBrainPoints(rand: () => number): Promise<Float32Array> {
  const res = await fetch("/brain-points.bin");
  if (!res.ok) throw new Error(`brain-points.bin ${res.status}`);
  const src = new Float32Array(await res.arrayBuffer());
  const srcCount = (src.length / 3) | 0;
  if (srcCount < 1) throw new Error("brain-points.bin empty");

  const out = new Float32Array(POINT_COUNT * 3);
  for (let i = 0; i < POINT_COUNT; i++) {
    const j = ((rand() * srcCount) | 0) * 3;
    const mx = src[j]; // width  (left–right)
    const my = src[j + 1]; // height (up–down)
    const mz = src[j + 2]; // length (front–back)
    out[i * 3] = mz * BRAIN_SCALE; // length → horizontal
    out[i * 3 + 1] = my * BRAIN_SCALE; // height → vertical
    out[i * 3 + 2] = mx * BRAIN_SCALE; // width  → depth
  }
  return out;
}

/** A wide scattered sphere — the "dispersed" state the name dissolves into. */
function sampleScatter(rand: () => number): Float32Array {
  const out = new Float32Array(POINT_COUNT * 3);
  for (let i = 0; i < POINT_COUNT; i++) {
    const u = rand() * 2 - 1;
    const theta = rand() * Math.PI * 2;
    const r = 30 + rand() * 34;
    const s = Math.sqrt(1 - u * u);
    out[i * 3] = r * s * Math.cos(theta);
    out[i * 3 + 1] = r * s * Math.sin(theta);
    out[i * 3 + 2] = r * u * 0.5;
  }
  return out;
}

// Camera distance so the ~46-unit-wide name fits horizontally at a given
// viewport aspect. Clamped to the designed 62 for landscape; on portrait
// phones it pulls the camera back so "FINN HUYNH" never overflows the edges.
const NAME_HALF_W = 30; // target visible half-width for the name, world units
const HALF_FOV = ((55 * Math.PI) / 180) / 2;
function fitCameraZ(aspect: number) {
  return Math.max(62, NAME_HALF_W / (Math.tan(HALF_FOV) * aspect));
}

const vertexShader = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aScale;
  attribute float aSeed;
  uniform float uBlend;
  uniform float uTime;
  uniform float uSize;
  varying float vTwinkle;
  void main() {
    float t = smoothstep(0.0, 1.0, uBlend);
    vec3 pos = mix(aFrom, aTo, t);
    // gentle drift so the cloud never looks frozen
    pos.x += sin(uTime * 0.6 + aSeed * 6.28) * 0.25;
    pos.y += cos(uTime * 0.5 + aSeed * 6.28) * 0.25;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vTwinkle = 0.6 + 0.4 * sin(uTime * 2.0 + aSeed * 12.0);
    gl_PointSize = uSize * aScale * (300.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vTwinkle;
  void main() {
    vec2 d = gl_PointCoord - vec2(0.5);
    float dist = length(d);
    float alpha = smoothstep(0.5, 0.0, dist);
    alpha *= alpha; // tighter, glowier core
    gl_FragColor = vec4(uColor * (0.7 + vTwinkle * 0.6), alpha * vTwinkle * uOpacity);
  }
`;

const digitVertex = /* glsl */ `
  attribute float aGlyph;
  attribute float aScale;
  attribute float aSeed;
  uniform float uTime;
  uniform float uSize;
  varying float vGlyph;
  varying float vFade;
  void main() {
    vGlyph = aGlyph;
    vec3 pos = position;
    // slow downward drift, wrapping through a tall slab
    pos.y = mod(pos.y - uTime * 1.2 + 40.0, 80.0) - 40.0;
    vFade = 0.25 + 0.25 * sin(uTime + aSeed * 20.0);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * aScale * (300.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const digitFragment = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform vec3 uColor;
  varying float vGlyph;
  varying float vFade;
  void main() {
    // atlas is two cells: 0 in [0,0.5], 1 in [0.5,1]. gl_PointCoord's Y origin
    // is top-left while the CanvasTexture is flipY, so flip Y or the glyphs
    // render upside down.
    vec2 pc = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
    vec2 uv = pc * vec2(0.5, 1.0) + vec2(vGlyph * 0.5, 0.0);
    float texel = texture2D(uAtlas, uv).r;
    if (texel < 0.15) discard;
    gl_FragColor = vec4(uColor, texel * vFade);
  }
`;

/** 2-cell atlas texture: a glowing "0" and "1". */
function makeDigitAtlas(THREE: ThreeModule) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 128, 64);
  ctx.fillStyle = "#fff";
  ctx.font = '700 46px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("0", 32, 34);
  ctx.fillText("1", 96, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function DigitalBrainstorm({
  progressRef,
}: DigitalBrainstormProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  // internal control surface shared with the RAF loop
  const control = useRef({
    setPair: (_from: Float32Array, _to: Float32Array) => {},
    setBlend: (_t: number) => {},
    setCameraZ: (_z: number) => {},
    segment: -1,
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanupFn: () => void = () => {};

    (async () => {
      try {
      const THREE = await import("three");
      if (disposed || !mountRef.current) return;

      // ServiceNow Kailani teal for the main cloud; Armis purple (brightened
      // so it glows additively on black) for the ambient binary digits.
      const TEAL = new THREE.Color("#8fcdb6");
      const PURPLE = new THREE.Color("#8b62c0");
      const rand = mulberry32(0xf1_00_d5);
      // real anatomical brain from the baked mesh; procedural CSG brain is the
      // fallback if the asset can't be fetched
      let brain: Float32Array;
      try {
        brain = await loadBrainPoints(rand);
        if (disposed || !mountRef.current) return;
      } catch {
        brain = sampleBrain(rand);
      }
      const name = sampleText("FINN HUYNH", mulberry32(0xbeef));
      const scatter = sampleScatter(rand);

      const scene = new THREE.Scene();
      // the canvas is a full-viewport fixed stage, so size off the window
      // (mount.clientHeight can be unsettled at mount time on some layouts)
      const vw = () => window.innerWidth;
      const vh = () => window.innerHeight;
      const camera = new THREE.PerspectiveCamera(55, vw() / vh(), 0.1, 1000);
      // responsive: pull back on narrow (portrait/phone) aspects so the name
      // fits. Kept in sync with the real canvas size by the render loop below.
      let baseZ = fitCameraZ(camera.aspect);
      camera.position.set(0, 0, baseZ);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(vw(), vh());
      mount.appendChild(renderer.domElement);

      // ---- main morphing cloud ----
      const geo = new THREE.BufferGeometry();
      const aFrom = new THREE.BufferAttribute(brain.slice(), 3);
      const aTo = new THREE.BufferAttribute(name.slice(), 3);
      const aScale = new Float32Array(POINT_COUNT);
      const aSeed = new Float32Array(POINT_COUNT);
      for (let i = 0; i < POINT_COUNT; i++) {
        aScale[i] = 0.45 + rand() * 0.7;
        aSeed[i] = rand();
      }
      geo.setAttribute("aFrom", aFrom);
      geo.setAttribute("aTo", aTo);
      geo.setAttribute("position", new THREE.BufferAttribute(brain.slice(), 3));
      geo.setAttribute("aScale", new THREE.BufferAttribute(aScale, 1));
      geo.setAttribute("aSeed", new THREE.BufferAttribute(aSeed, 1));

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uBlend: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: 1.9 },
          uColor: { value: TEAL },
          uOpacity: { value: 1 },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, material);
      scene.add(points);

      // ---- ambient binary digits ----
      const atlas = makeDigitAtlas(THREE);
      const dGeo = new THREE.BufferGeometry();
      const dPos = new Float32Array(DIGIT_COUNT * 3);
      const dGlyph = new Float32Array(DIGIT_COUNT);
      const dScale = new Float32Array(DIGIT_COUNT);
      const dSeed = new Float32Array(DIGIT_COUNT);
      for (let i = 0; i < DIGIT_COUNT; i++) {
        dPos[i * 3] = (rand() - 0.5) * 90;
        dPos[i * 3 + 1] = (rand() - 0.5) * 80;
        dPos[i * 3 + 2] = -10 - rand() * 40;
        dGlyph[i] = rand() > 0.5 ? 1 : 0;
        dScale[i] = 1.5 + rand() * 2.5;
        dSeed[i] = rand();
      }
      dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
      dGeo.setAttribute("aGlyph", new THREE.BufferAttribute(dGlyph, 1));
      dGeo.setAttribute("aScale", new THREE.BufferAttribute(dScale, 1));
      dGeo.setAttribute("aSeed", new THREE.BufferAttribute(dSeed, 1));
      const dMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: 5 },
          uColor: { value: PURPLE },
          uAtlas: { value: atlas },
        },
        vertexShader: digitVertex,
        fragmentShader: digitFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const digits = new THREE.Points(dGeo, dMat);
      scene.add(digits);

      // ---- control wiring ----
      control.current.setPair = (from, to) => {
        (geo.getAttribute("aFrom") as THREE.BufferAttribute).copyArray(from);
        (geo.getAttribute("aTo") as THREE.BufferAttribute).copyArray(to);
        geo.getAttribute("aFrom").needsUpdate = true;
        geo.getAttribute("aTo").needsUpdate = true;
      };
      control.current.setBlend = (t) => {
        material.uniforms.uBlend.value = t;
      };
      control.current.setCameraZ = (z) => {
        camera.position.z = z;
      };
      const setOpacity = (o: number) => {
        material.uniforms.uOpacity.value = o;
      };

      // intro auto-play: brain → FINN HUYNH, slow, time-based, once
      const introStart = performance.now();
      const INTRO_MS = 3200;
      let introDone = false;
      control.current.segment = -1; // -1 = intro (brain→name); 0 = scroll (name→scatter)

      // ---- resize ----
      const onResize = () => {
        const w = vw();
        const h = vh();
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        camera.position.z = baseZ;
      };
      window.addEventListener("resize", onResize);

      // ---- pause when scrolled out of view ----
      let visible = true;
      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
        },
        { threshold: 0 },
      );
      io.observe(mount);

      // ---- render loop ----
      const clock = new THREE.Clock();
      let raf = 0;
      let lastW = 0;
      let lastH = 0;
      // the name dissolves + fades over this slice of scroll (roughly the
      // name→skills beat transition), then stays gone for the later beats.
      const FADE_START = 0.02;
      const FADE_END = 0.24;

      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;

        // keep canvas + camera + framing synced to the real canvas size.
        // Runs every frame but only reacts on change, so it self-heals if the
        // initial mount dimensions were unsettled (a headless/mobile hazard).
        const w = mount.clientWidth || vw();
        const h = mount.clientHeight || vh();
        if (w !== lastW || h !== lastH) {
          lastW = w;
          lastH = h;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          baseZ = fitCameraZ(camera.aspect);
        }

        const time = clock.getElapsedTime();
        material.uniforms.uTime.value = time;
        dMat.uniforms.uTime.value = time;

        const p = Math.max(0, Math.min(1, progressRef.current));

        if (!introDone && p < 0.01) {
          // load-in: brain slowly resolves into FINN HUYNH
          const it = Math.min((performance.now() - introStart) / INTRO_MS, 1);
          if (control.current.segment !== -1) {
            control.current.setPair(brain, name);
            control.current.segment = -1;
          }
          control.current.setBlend(it);
          setOpacity(1);
          if (it >= 1) introDone = true;
        } else {
          introDone = true;
          // scroll: FINN HUYNH disperses into scatter and fades away
          if (control.current.segment !== 0) {
            control.current.setPair(name, scatter);
            control.current.segment = 0;
          }
          const fade = Math.max(
            0,
            Math.min(1, (p - FADE_START) / (FADE_END - FADE_START)),
          );
          control.current.setBlend(fade);
          setOpacity(1 - fade);
          control.current.setCameraZ(baseZ - p * 8);
        }

        // slow ambient rotation of the whole field
        points.rotation.y = Math.sin(time * 0.05) * 0.12;
        digits.rotation.y = points.rotation.y * 0.5;

        renderer.render(scene, camera);
      };
      tick();

      cleanupFn = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        io.disconnect();
        geo.dispose();
        material.dispose();
        dGeo.dispose();
        dMat.dispose();
        atlas.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
      } catch (e) {
        // WebGL/three failure — leave the canvas empty; the DOM beats still
        // render over the dark stage. Never let this crash the page.
        console.error("DigitalBrainstorm init failed:", e);
      }
    })();

    return () => {
      disposed = true;
      cleanupFn();
    };
    // progressRef is a stable ref object; the scene builds once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
}
