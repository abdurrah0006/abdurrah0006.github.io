import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer
} from "three";
import { clamp, mix } from "../../../hooks/scrollEngine";
import { FOOTER_DIAL_SHAPE, fragmentShader, vertexShader } from "./shaders";
import { sampleHeading } from "./sampleHeading";
import { DUST_CONTROLS, mouseDustTarget } from "./dustInteraction";

const DESKTOP_POINTS = 6400;
const MOBILE_POINTS = 2000;
const MOBILE_QUALITY = [
  { count: MOBILE_POINTS, dpr: 1.2 },
  { count: 1520, dpr: 1 },
  { count: 1120, dpr: .85 },
  { count: 900, dpr: .70 }
];
const MAX_FRAME_STEP = .1;

function makeSeeds() {
  const values = new Float32Array(DESKTOP_POINTS * 3);
  for (let index = 0; index < DESKTOP_POINTS; index += 1) {
    // Low-discrepancy samples keep the same distribution at either draw count.
    values[index * 3] = (index * .8191725134 + .5) % 1;
    values[index * 3 + 1] = (index * .6710436067 + .5) % 1;
    values[index * 3 + 2] = (index * .5497004779 + .5) % 1;
  }
  return values;
}

export default function createPointCloud(canvas) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
    stencil: false
  });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 16);
  camera.position.z = 4;

  const geometry = new BufferGeometry();
  const seeds = makeSeeds();
  geometry.setAttribute("position", new BufferAttribute(seeds, 3));
  const textPositions = new BufferAttribute(new Float32Array(DESKTOP_POINTS * 2), 2).setUsage(DynamicDrawUsage);
  geometry.setAttribute("aText", textPositions);
  const uniforms = {
    uFrom: { value: 0 },
    uTo: { value: 0 },
    uMorph: { value: 0 },
    uTime: { value: 0 },
    uText: { value: new Vector2() },
    uTextBox: { value: new Vector2() },
    uDial: { value: new Vector3(0, 0, .9) },
    uFooterDial: { value: new Vector3() },
    uViewportHeight: { value: 1 },
    uSpinAge: { value: 10 },
    uMotion: { value: 1 },
    uAspect: { value: 1 },
    uDpr: { value: 1 },
    uPointScale: { value: 1 },
    uPointer: { value: new Vector2() },
    uPressure: { value: 0 },
    uPulse: { value: new Vector2() },
    uPulseAge: { value: 2 },
    uGatherPoint: { value: new Vector2() },
    uGatherRadius: { value: 0 },
    uGather: { value: 0 },
    uInk: { value: new Color() },
    uAccent: { value: new Color() },
    uWarm: { value: new Color() }
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const pointer = new Vector2();
  let frame = 0;
  let previousTime = 0;
  let pointerTime = -Infinity;
  let pulseTime = -Infinity;
  let spinTime = -Infinity;
  let touchActive = false;
  let touchGather = null;
  let touchUntil = 0;
  let reduced = false;
  let covered = false;
  let contextLost = false;
  let ready = false;
  let width = 1;
  let height = 1;
  let boundHeading;
  let headingSamples = new WeakMap();
  let mobile = false;
  let quality = 0;
  let timingStart = 0;
  let timingFrames = 0;
  const coarse = matchMedia("(pointer: coarse)");

  function cachedHeading({ heading, width, height }) {
    const cached = heading && headingSamples.get(heading);
    return cached && cached.width === width && cached.height === height ? cached : undefined;
  }

  function prepareHeading({ heading, width, height }) {
    const sample = sampleHeading(heading);
    const positions = sample ? new Float32Array(DESKTOP_POINTS * 2) : null;
    if (positions) {
      for (let index = 0; index < DESKTOP_POINTS; index += 1) {
        const point = Math.floor(seeds[index * 3 + 1] * (sample.length / 2)) * 2;
        positions[index * 2] = sample[point];
        positions[index * 2 + 1] = sample[point + 1];
      }
    }
    headingSamples.set(heading, { width, height, points: positions });
  }

  function adaptQuality(now) {
    if (!mobile) return;
    if (!timingStart) timingStart = now;
    else timingFrames += 1;
    const elapsed = now - timingStart;
    if (elapsed < (quality ? 720 : 500) || timingFrames < 4) return;

    const interval = elapsed / timingFrames;
    const lowest = MOBILE_QUALITY.length - 1;
    const lowerThreshold = quality === lowest - 1 ? 34 : 24;
    const raiseThreshold = quality === lowest ? 23 : 18.5;
    const next = interval > lowerThreshold ? Math.min(quality + 1, lowest)
      : interval < raiseThreshold && elapsed >= 1800 ? Math.max(quality - 1, 0)
        : quality;
    if (next !== quality) {
      quality = next;
      applyQuality();
    }
    if (interval >= raiseThreshold || elapsed >= 1800 || !quality) {
      timingStart = now;
      timingFrames = 0;
    }
  }

  function updateAttraction(now, dt) {
    if (touchUntil && now >= touchUntil) {
      touchGather = null;
      touchUntil = 0;
    }
    const target = touchGather ?? (mouseDustTarget.active ? mouseDustTarget : null);
    const gather = uniforms.uGather;
    if (target) {
      uniforms.uGatherPoint.value.set((target.x - width / 2) * 2 / height, 1 - target.y * 2 / height);
      uniforms.uGatherRadius.value = target.radius * 2 / height;
    }
    gather.value = mix(gather.value, target ? 1 : 0, 1 - Math.exp(-dt * (target ? 5.8 : 3.6)));
    if (gather.value < .002) gather.value = 0;
  }

  const render = (now) => {
    frame = 0;
    if (document.hidden || contextLost || (covered && ready)) return;

    if (!reduced) {
      adaptQuality(now);
      const dt = previousTime ? Math.min((now - previousTime) / 1000, MAX_FRAME_STEP) : 0;
      const damping = 1 - Math.exp(-dt * 13);
      previousTime = now;
      uniforms.uTime.value += dt;
      uniforms.uPointer.value.lerp(pointer, damping);
      const elapsed = uniforms.uTime.value;
      uniforms.uSpinAge.value = Math.min(elapsed - spinTime, 10);
      const pressure = (touchActive ? .92 : .67) * Math.exp(-Math.max(0, elapsed - pointerTime - .16) * 4);
      uniforms.uPressure.value = mix(uniforms.uPressure.value, pressure, damping);
      uniforms.uPulseAge.value = Math.min(elapsed - pulseTime, 2);
      updateAttraction(now, dt);
    }

    renderer.render(scene, camera);
    if (!ready) {
      canvas.setAttribute("data-ready", "");
      ready = true;
    }
    if (!reduced && !covered) schedule();
  };

  function schedule() {
    if (!frame && !document.hidden && !contextLost && (!covered || !ready)) {
      frame = requestAnimationFrame(render);
    }
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    timingStart = 0;
    timingFrames = 0;
    touchActive = false;
    touchGather = null;
    touchUntil = 0;
    pointerTime = -Infinity;
    pulseTime = -Infinity;
    spinTime = -Infinity;
    uniforms.uPressure.value = 0;
    uniforms.uPulseAge.value = 2;
    uniforms.uSpinAge.value = 10;
    uniforms.uGather.value = 0;
  }

  function applyQuality() {
    const budget = mobile ? MOBILE_QUALITY[quality] : { count: DESKTOP_POINTS, dpr: 1.5 };
    const dpr = Math.min(window.devicePixelRatio || 1, budget.dpr);
    geometry.setDrawRange(0, budget.count);
    uniforms.uDpr.value = dpr;
    uniforms.uPointScale.value = mobile ? (MOBILE_POINTS / budget.count) ** .34 : 1;
    renderer.setDrawingBufferSize(width, height, dpr);
  }

  function uploadHeading() {
    if (!boundHeading) return;
    const length = 2 * (mobile ? MOBILE_POINTS : DESKTOP_POINTS);
    textPositions.array.set(boundHeading.subarray(0, length));
    textPositions.clearUpdateRanges();
    textPositions.addUpdateRange(0, length);
    textPositions.needsUpdate = true;
  }

  function resize() {
    const nextWidth = Math.max(1, canvas.clientWidth);
    const nextHeight = Math.max(1, canvas.clientHeight);
    const nextMobile = nextWidth <= 720 || coarse.matches;
    const cap = nextMobile ? MOBILE_QUALITY[quality].dpr : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    if (nextWidth === width && nextHeight === height && nextMobile === mobile &&
        uniforms.uDpr.value === dpr && geometry.drawRange.count !== Infinity) return;

    if (nextMobile !== mobile) {
      mobile = nextMobile;
      quality = 0;
      uploadHeading();
    }
    width = nextWidth;
    height = nextHeight;
    const aspect = width / height;
    uniforms.uAspect.value = aspect;
    uniforms.uViewportHeight.value = height;
    camera.left = -aspect;
    camera.right = aspect;
    camera.updateProjectionMatrix();
    applyQuality();
    schedule();
  }

  function aim(x, y, pulse = false) {
    if (reduced || covered) return;
    pointer.set((x / width * 2 - 1) * uniforms.uAspect.value, 1 - y / height * 2);
    if (uniforms.uPressure.value < .04 || pulse) uniforms.uPointer.value.copy(pointer);
    pointerTime = uniforms.uTime.value;
    if (pulse) {
      pulseTime = pointerTime;
      uniforms.uPulse.value.copy(pointer);
    }
  }

  const mouseMove = (event) => {
    if (event.pointerType !== "touch") aim(event.clientX, event.clientY);
  };
  const mouseDown = (event) => {
    if (event.pointerType !== "touch" && event.isPrimary) aim(event.clientX, event.clientY, true);
  };
  const touch = (event) => {
    if (covered) return;
    const finger = event.touches[0];
    touchActive = Boolean(finger);
    if (finger) aim(finger.clientX, finger.clientY, event.type === "touchstart");

    if (event.type === "touchstart") {
      const target = event.target.closest?.(`${DUST_CONTROLS}, [data-dust-area]`);
      touchUntil = 0;
      touchGather = !reduced && target && event.touches.length === 1
        ? { x: finger.clientX, y: finger.clientY, radius: 43, start: performance.now() }
        : null;
    } else if (event.type === "touchmove" && touchGather && finger &&
               Math.hypot(finger.clientX - touchGather.x, finger.clientY - touchGather.y) > 12) {
      touchGather = null;
    } else if (event.type === "touchend" && touchGather) {
      if (performance.now() - touchGather.start < 190) touchUntil = performance.now() + 330;
      else touchGather = null;
    } else if (event.type === "touchcancel") {
      touchGather = null;
      touchUntil = 0;
    }
  };
  const onVisibility = () => { if (document.hidden) pause(); else schedule(); };
  const spinDial = () => {
    if (!reduced) spinTime = uniforms.uTime.value;
  };
  const onContextLost = (event) => {
    event.preventDefault();
    contextLost = true;
    canvas.removeAttribute("data-ready");
    ready = false;
    pause();
  };
  const onContextRestored = () => {
    contextLost = false;
    resize();
    schedule();
  };

  const viewport = new ResizeObserver(resize);
  viewport.observe(canvas);
  window.addEventListener("resize", resize, { passive: true });
  coarse.addEventListener("change", resize);
  window.addEventListener("pointermove", mouseMove, { passive: true });
  window.addEventListener("pointerdown", mouseDown, { passive: true });
  window.addEventListener("portfolio:spin-dial", spinDial);
  const touchEvents = ["touchstart", "touchmove", "touchend", "touchcancel"];
  touchEvents.forEach((type) => window.addEventListener(type, touch, { passive: true }));
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  resize();

  return {
    setCovered(value) {
      covered = value;
      if (covered && ready) pause();
      else schedule();
    },
    prepareHeading,
    hasHeading(marker) {
      return Boolean(cachedHeading(marker));
    },
    invalidateHeadings() {
      headingSamples = new WeakMap();
    },
    placeDials(dial, footer, scrollY) {
      if (dial) {
        uniforms.uDial.value.set(
          (dial.x - width / 2) * 2 / height,
          1 - (dial.y - scrollY) * 2 / height,
          dial.r * 2 / height
        );
      } else if (dial === null) {
        uniforms.uDial.value.set(0, 0, .88);
      }
      if (footer) {
        const center = uniforms.uFooterDial.value;
        const x = (footer.x - width / 2) * 2 / height;
        const y = 1 - (footer.y - scrollY) * 2 / height;
        const r = footer.r * 2 / height;
        if (center.x !== x || center.y !== y || center.z !== r) {
          center.set(x, y, r);
          if (reduced && uniforms.uTo.value === FOOTER_DIAL_SHAPE) schedule();
        }
      }
    },
    morph(from, to, progress, scrollY) {
      const value = clamp(progress);
      if (reduced && uniforms.uFrom.value === from.shape && uniforms.uTo.value === to.shape) return;
      // Heading transitions pass through the aurora, so both ends can use
      // the same glyph buffer when a heading settles or starts to disperse.
      const heading = to.heading ? to : from;
      const sample = cachedHeading(heading)?.points;
      uniforms.uFrom.value = from.heading && !sample ? 1 : from.shape;
      uniforms.uTo.value = to.heading && !sample ? 1 : to.shape;
      if (sample) {
        if (sample !== boundHeading) {
          boundHeading = sample;
          uploadHeading();
        }
        uniforms.uText.value.set(heading.left, heading.top - scrollY);
        uniforms.uTextBox.value.set(heading.width, heading.height);
      }
      uniforms.uMorph.value = value * value * (3 - 2 * value);
      schedule();
    },
    palette(ink, accent, warm) {
      uniforms.uInk.value.set(ink);
      uniforms.uAccent.value.set(accent);
      uniforms.uWarm.value.set(warm);
      schedule();
    },
    motionOff(value) {
      reduced = value;
      uniforms.uMotion.value = value ? 0 : 1;
      if (reduced) {
        pause();
        uniforms.uTime.value = 0;
      }
      schedule();
    },
    dispose() {
      pause();
      viewport.disconnect();
      window.removeEventListener("resize", resize);
      coarse.removeEventListener("change", resize);
      window.removeEventListener("pointermove", mouseMove);
      window.removeEventListener("pointerdown", mouseDown);
      window.removeEventListener("portfolio:spin-dial", spinDial);
      touchEvents.forEach((type) => window.removeEventListener(type, touch));
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      canvas.removeAttribute("data-ready");
    }
  };
}
