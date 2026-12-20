import { useEffect } from "react";
import { clamp } from "./scrollEngine";

const TARGETS = "[data-magnetic], .button, .ui-link, .interactive-link, .statement-link";

export default function useMagnetism(motionReduced, routeKey) {
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine)");
    if (motionReduced) return undefined;
    const tokens = getComputedStyle(document.documentElement);
    const distance = Number(tokens.getPropertyValue("--magnet-distance"));
    const strength = Number(tokens.getPropertyValue("--magnet-strength"));

    let target;
    let rect;
    let frame = 0;
    let offsetX = 0;
    let offsetY = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target?.style.removeProperty("--magnet-x");
      target?.style.removeProperty("--magnet-y");
      target = null;
    };

    const move = (event) => {
      if (!media.matches || event.pointerType === "touch") {
        if (target) clear();
        return;
      }

      const next = event.target.closest?.(TARGETS);
      if (next !== target) {
        clear();
        if (!next || next.matches(":disabled")) return;
        target = next;
        rect = target.getBoundingClientRect();
      }
      if (!target) return;

      offsetX = clamp((event.clientX - rect.left - rect.width / 2) * strength, -distance, distance);
      offsetY = clamp((event.clientY - rect.top - rect.height / 2) * strength, -distance, distance);
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        target.style.setProperty("--magnet-x", offsetX + "px");
        target.style.setProperty("--magnet-y", offsetY + "px");
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("blur", clear);
    document.documentElement.addEventListener("pointerleave", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", clear);
      window.removeEventListener("blur", clear);
      document.documentElement.removeEventListener("pointerleave", clear);
      media.removeEventListener("change", clear);
    };
  }, [motionReduced, routeKey]);
}
