import { useEffect, useRef } from "react";
import OrbitPattern from "../OrbitPattern/OrbitPattern";
import { DUST_CONTROLS, setMouseDustTarget } from "../../3d/PointCloud/dustInteraction";
import { useTheme } from "../../../context/theme";
import { subscribe } from "../../../hooks/scrollEngine";
import "./CustomCursor.css";

const NATIVE = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export default function CustomCursor() {
  const dot = useRef(null);
  const trail = useRef(null);
  const rotor = useRef(null);
  const { motionReduced } = useTheme();

  useEffect(() => {
    if (motionReduced) return undefined;
    const root = document.documentElement;
    const center = dot.current;
    const ring = trail.current;
    const wheel = rotor.current;
    const media = matchMedia(FINE_POINTER);
    const tokens = getComputedStyle(wheel);
    const hoverRate = Number(tokens.getPropertyValue("--cursor-hover-rate"));
    const trailLag = Number(tokens.getPropertyValue("--cursor-trail-lag"));
    const trailLimit = Number(tokens.getPropertyValue("--cursor-trail-limit"));
    const pointer = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let visible = false;
    let hovering = false;
    let circleX = 0;
    let circleY = 0;
    let circleRadius = 0;
    let frame = 0;
    let lastTime = 0;

    const paint = (time) => {
      frame = 0;
      const dt = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      const ease = 1 - Math.exp(-dt / trailLag);
      position.x += (pointer.x - position.x) * ease;
      position.y += (pointer.y - position.y) * ease;

      // Keep the ring nearby even when a mouse jump spans the viewport.
      const offset = Math.hypot(pointer.x - position.x, pointer.y - position.y);
      const weight = offset > trailLimit ? trailLimit / offset : 1;
      const x = pointer.x + (position.x - pointer.x) * weight;
      const y = pointer.y + (position.y - pointer.y) * weight;
      circleX = x;
      circleY = y;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      setMouseDustTarget(x, y, hovering, circleRadius);

      if (visible && offset > .12) frame = requestAnimationFrame(paint);
      else lastTime = 0;
    };

    const hide = () => {
      visible = false;
      hovering = false;
      setMouseDustTarget(circleX, circleY, false);
      wheel.getAnimations()[0]?.updatePlaybackRate(1);
      root.removeAttribute("data-custom-cursor");
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };

    const updateTarget = (target) => {
      const next = Boolean(target?.closest?.(DUST_CONTROLS));
      if (hovering === next) return;
      hovering = next;
      if (visible) setMouseDustTarget(circleX, circleY, next, circleRadius);
      wheel.getAnimations()[0]?.updatePlaybackRate(next ? hoverRate : 1);
    };

    const move = (event) => {
      if (!media.matches || event.pointerType === "touch" || event.target.closest?.(NATIVE)) {
        hide();
        return;
      }

      pointer.x = event.clientX;
      pointer.y = event.clientY;
      center.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      if (!visible) {
        position.x = pointer.x;
        position.y = pointer.y;
        circleX = pointer.x;
        circleY = pointer.y;
        circleRadius = wheel.offsetWidth * .43;
        root.setAttribute("data-custom-cursor", "");
        visible = true;
      }
      updateTarget(event.target);
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const press = (event) => {
      if (event.pointerType === "touch") hide();
    };
    const onKey = (event) => { if (event.key === "Tab") hide(); };
    const scrolled = () => {
      if (!visible) return;
      const target = document.elementFromPoint(pointer.x, pointer.y);
      if (target?.closest(NATIVE)) hide();
      else updateTarget(target);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", onKey);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", hide);
    media.addEventListener("change", hide);
    const unsubscribe = subscribe(scrolled);

    return () => {
      hide();
      unsubscribe();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", onKey);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", hide);
      media.removeEventListener("change", hide);
    };
  }, [motionReduced]);

  if (motionReduced) return null;

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div className="cursor-trail" ref={trail}>
        <div className="cursor-ring" ref={rotor}>
          <div className="cursor-ring-line" />
          <OrbitPattern compact />
        </div>
      </div>
      <div className="cursor-dot" ref={dot} />
    </div>
  );
}
