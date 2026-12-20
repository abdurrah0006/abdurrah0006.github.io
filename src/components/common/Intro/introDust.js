import { sampleHeading } from "../../3d/PointCloud/sampleHeading";
import { clamp, mix } from "../../../hooks/scrollEngine";

const TAU = Math.PI * 2;
const fraction = (value) => value - Math.floor(value);

export const smooth = (progress) => progress * progress * (3 - 2 * progress);

export function rotateIntro(element, duration, angle = 0) {
  const spin = element.animate(
    [{ transform: "rotate(0turn)" }, { transform: "rotate(1turn)" }],
    { duration, iterations: Infinity }
  );
  spin.currentTime = angle * duration / TAU;
  return spin;
}

export default function createIntroDust(canvas, dial, name, orbitDuration) {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const coarse = matchMedia("(pointer: coarse)");
  const palette = getComputedStyle(canvas);
  const groups = [
    { color: palette.getPropertyValue("--color-text-muted").trim(), opacity: .68, points: [] },
    { color: palette.getPropertyValue("--color-accent").trim(), opacity: .9, points: [] },
    { color: palette.getPropertyValue("--color-dust-warm").trim(), opacity: .61, points: [] }
  ];
  let width = 0;
  let height = 0;
  let dpr = 0;
  let radius = 0;
  let sample;
  let prepared = false;
  let still;
  let orbit;

  function measure(refreshFont) {
    const bounds = canvas.parentElement.getBoundingClientRect();
    const compact = coarse.matches || bounds.width <= 720;
    const lowPower = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4;
    const count = compact ? (lowPower ? 300 : 380) : 860;
    const nextDpr = Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5);
    const nextRadius = dial.offsetWidth * .43;
    if (!refreshFont && bounds.width === width && bounds.height === height && nextDpr === dpr && nextRadius === radius) {
      return Boolean(sample);
    }

    width = bounds.width;
    height = bounds.height;
    dpr = nextDpr;
    radius = nextRadius;
    still = undefined;
    const pixelWidth = Math.max(1, Math.round(width * nextDpr));
    const pixelHeight = Math.max(1, Math.round(height * nextDpr));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const label = name.getBoundingClientRect();
    prepared ||= refreshFont;
    sample = prepared ? sampleHeading(name) : null;
    const left = label.left - bounds.left;
    const top = label.top - bounds.top;
    const groupSize = sample ? sample.length / 2 : 0;

    groups.forEach(({ points }) => { points.length = 0; });
    for (let index = 0; index < count; index += 1) {
      const angle = fraction(index * .6180339887 + .35) * TAU;
      const grain = fraction(index * .7548776662 + .14);
      const drift = fraction(index * .569840291 + .6);
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      const edge = Math.min(width / 2 / Math.max(Math.abs(x), .001), height / 2 / Math.max(Math.abs(y), .001));
      const point = Math.floor(drift * groupSize) * 2;
      const group = groups[grain < .42 ? 0 : grain < .88 ? 1 : 2];
      group.points.push({
        angle, drift, x, y,
        start: edge * (.93 + .18 * grain),
        offset: (grain - .5) * (3.5 + drift * 5),
        size: .62 + grain * .8,
        glyphX: sample ? left + sample[point] : width / 2,
        glyphY: sample ? top + sample[point + 1] : height / 2
      });
    }

    return Boolean(sample);
  }

  function draw(angle, gather, form, disperse, opacity) {
    const ring = gather === 1 && form === 0;
    const holding = sample && form === 1 && disperse === 0;

    // Reuse the circle and the held name. During the count only the circle's
    // composited rotation changes, so there is no particle repaint per tick.
    if (ring) {
      orbit ??= rotateIntro(canvas, orbitDuration, angle);
      if (still === "ring") return;
    } else if (orbit) {
      orbit.cancel();
      orbit = undefined;
    }
    if (holding && still === "name") return;
    still = ring ? "ring" : holding ? "name" : undefined;

    context.clearRect(0, 0, width, height);
    const strength = opacity * (1 - disperse);
    if (strength <= .005) return;

    const gatherBend = Math.sin(gather * Math.PI);
    const widthCenter = width / 2;
    const heightCenter = height / 2;
    const spread = disperse * Math.min(width, height) * .2;
    const rotation = ring ? 0 : angle;
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);

    for (const { color, opacity: ink, points } of groups) {
      context.beginPath();
      for (const point of points) {
        const glyph = sample ? smooth(clamp((form - point.drift * .12) / (1 - point.drift * .12))) : 0;
        let x = point.glyphX + point.x * spread;
        let y = point.glyphY + point.y * spread;

        if (glyph < 1) {
          let orbit = radius + point.offset;
          let dx = point.x * cos - point.y * sin;
          let dy = point.y * cos + point.x * sin;

          if (gather < 1) {
            const arrived = smooth(clamp((gather - point.drift * .17) / (1 - point.drift * .17)));
            const turn = point.angle + rotation * arrived + gatherBend * (.28 + point.drift * .52);
            orbit = mix(point.start, orbit, arrived);
            dx = Math.cos(turn);
            dy = Math.sin(turn);
          }

          x = mix(widthCenter + dx * orbit, x, glyph);
          y = mix(heightCenter + dy * orbit, y, glyph);
        }
        const size = point.size + glyph * .33;
        context.moveTo(x + size, y);
        context.arc(x, y, size, 0, TAU);
      }
      context.fillStyle = color;
      context.globalAlpha = strength * ink;
      context.fill();
    }
    context.globalAlpha = 1;
  }

  return {
    measure,
    draw,
    setHidden(hidden) {
      if (hidden) orbit?.pause();
      else orbit?.play();
    },
    dispose() { orbit?.cancel(); }
  };
}
