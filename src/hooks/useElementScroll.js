import { useEffect, useRef } from "react";
import { useTheme } from "../context/theme";
import { subscribe } from "./scrollEngine";

export default function useElementScroll(ref, callback) {
  const latest = useRef(callback);
  const { motionReduced } = useTheme();

  useEffect(() => {
    latest.current = callback;
  }, [callback]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let top = 0;
    let height = 0;
    let active = true;
    const update = ({ y, vh, velocity }) => {
      const offset = top - y;
      latest.current({ vh, velocity, motionOff: motionReduced }, { top: offset, height, bottom: offset + height });
    };
    const measure = () => {
      if (!active) return;
      const rect = element.getBoundingClientRect();
      top = rect.top + window.scrollY;
      height = rect.height;
      update({ y: window.scrollY, vh: window.innerHeight, velocity: 0 });
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    if (element.parentElement) resize.observe(element.parentElement);
    const main = element.closest("main");
    if (main && main !== element.parentElement) resize.observe(main);
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure, { passive: true });
    const unsubscribe = subscribe(update);

    return () => {
      active = false;
      resize.disconnect();
      window.removeEventListener("resize", measure);
      unsubscribe();
    };
  }, [ref, motionReduced]);
}
