import { useEffect, useRef } from "react";
import { useTheme } from "../../../context/theme";
import "./OrbitPattern.css";

const TAU = 2 * Math.PI;

function makeRandom() {
  let value = 6103;
  return () => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function drawOrbit(context, size, ink, accent, compact, calibrated) {
  const random = makeRandom();
  const radius = size * .43;
  const detail = compact ? .78 : 1;
  const point = (angle, distance) => [Math.cos(angle) * distance, Math.sin(angle) * distance];

  context.translate(size / 2, size / 2);
  context.lineCap = "round";

  if (calibrated) {
    for (let index = 0; index < 120; index += 1) {
      const angle = index * TAU / 120;
      const major = index % 10 === 0;
      const cardinal = index % 30 === 0;
      const end = radius - size * .023;
      const length = size * (cardinal ? .018 : major ? .013 : .004);

      context.beginPath();
      context.strokeStyle = cardinal ? accent : ink;
      context.globalAlpha = cardinal ? .93 : major ? .75 : .38;
      context.lineWidth = cardinal ? 1.5 : major ? 1.12 : .72;
      context.moveTo(...point(angle, end));
      context.lineTo(...point(angle, end - length));
      context.stroke();
    }
  }

  // Uneven bands of engraved ticks leave quieter stretches of the circle.
  for (let index = 0; index < 164; index += 1) {
    const angle = (index + .5 * random()) * TAU / 164;
    const density = .57 + .35 * Math.sin(angle * 5 + .6) + .12 * Math.cos(angle * 11);
    const keep = random();
    const length = (.004 + random() ** 2 * .026) * size;
    const offset = (.003 + random() * .013) * size;
    if (keep > density || (compact && index % 3 !== 0)) continue;

    context.beginPath();
    context.strokeStyle = index % 6 === 0 ? accent : ink;
    context.globalAlpha = (.26 + keep * .6) * detail;
    context.lineWidth = compact ? .85 : keep > .49 ? 1.15 : .8;
    context.moveTo(...point(angle, radius + offset));
    context.lineTo(...point(angle, radius + length + offset));
    context.stroke();
  }

  // Disconnected arcs cross between the engraved bands.
  for (const [angle, span, offset] of [[.2, .34, -.012], [1.21, .19, .029], [2.16, .42, .019], [3.13, .28, -.024], [4.28, .47, .016], [5.45, .28, -.012]]) {
    context.beginPath();
    context.globalAlpha = compact ? .82 : .50;
    context.strokeStyle = accent;
    context.lineWidth = .8;
    context.setLineDash([size * .051, size * .012, size * .009, size * .015]);
    context.arc(0, 0, radius + offset * size, angle, angle + span);
    context.stroke();
  }
  context.setLineDash([]);

  for (const angle of [.74, 1.82, 2.95, 3.88, 5.17, 5.9]) {
    for (let index = 0; index < (compact ? 5 : 23); index += 1) {
      const [x, y] = point(angle + (random() - .5) * .20, radius + (random() - .4) * size * .10);
      const dot = random();
      context.beginPath();
      context.fillStyle = dot > .59 ? accent : ink;
      context.globalAlpha = .23 + dot * .58;
      context.arc(x, y, compact ? .45 + dot * .25 : .65 + dot ** 2 * 1.45, 0, TAU);
      context.fill();
    }
  }
}

export default function OrbitPattern({ compact = false, calibrated = false, deferred = false }) {
  const ref = useRef(null);
  const { mode } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return undefined;
    const coarse = matchMedia("(pointer: coarse)");
    let lastSize = 0;
    let lastDpr = 0;
    let onScreen = !deferred;
    let nearby = !deferred;
    let pendingDraw = 0;
    const deferDraw = window.requestIdleCallback?.bind(window) ?? window.requestAnimationFrame.bind(window);
    const cancelDraw = window.cancelIdleCallback?.bind(window) ?? window.cancelAnimationFrame.bind(window);

    const draw = () => {
      pendingDraw = 0;
      if (!nearby || (deferred && document.hidden)) return;
      const size = canvas.clientWidth;
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, coarse.matches ? 1.5 : 2);
      if (size === lastSize && dpr === lastDpr) return;
      lastSize = size;
      lastDpr = dpr;
      canvas.width = Math.round(size * dpr);
      canvas.height = canvas.width;
      const scale = canvas.width / size;
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const palette = getComputedStyle(canvas);
      const ink = palette.getPropertyValue("--color-text-muted").trim();
      const accent = palette.getPropertyValue("--color-accent").trim();
      drawOrbit(context, size, ink, accent, compact, calibrated);
    };

    const requestDraw = () => {
      if (!deferred) draw();
      else if (nearby && !document.hidden && !pendingDraw) {
        pendingDraw = deferDraw(draw, { timeout: 400 });
      }
    };

    const frame = deferred ? 0 : requestAnimationFrame(draw);
    const resize = new ResizeObserver(requestDraw);
    resize.observe(canvas);
    coarse.addEventListener("change", requestDraw);

    // Prepare the engraving while it is approaching the viewport. Keep the
    // actual visibility observer concerned only with animation playback.
    const prepare = deferred ? new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      requestDraw();
    }, { rootMargin: "600px 0px" }) : null;
    prepare?.observe(canvas.parentElement);

    const syncMotion = () => {
      if (calibrated) canvas.style.animationPlayState = onScreen && !document.hidden ? "" : "paused";
      if (deferred) requestDraw();
    };
    const visibility = calibrated || deferred ? new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncMotion();
    }) : null;
    visibility?.observe(canvas.parentElement);
    if (calibrated || deferred) document.addEventListener("visibilitychange", syncMotion);

    return () => {
      cancelAnimationFrame(frame);
      if (pendingDraw) cancelDraw(pendingDraw);
      resize.disconnect();
      prepare?.disconnect();
      visibility?.disconnect();
      coarse.removeEventListener("change", requestDraw);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, [calibrated, compact, deferred, mode]);

  return <canvas ref={ref} className="orbit-pattern" aria-hidden="true" />;
}
