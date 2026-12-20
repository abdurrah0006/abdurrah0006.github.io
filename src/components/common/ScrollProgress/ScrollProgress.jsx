import { useEffect, useRef } from "react";
import { clamp, subscribe } from "../../../hooks/scrollEngine";
import "./ScrollProgress.css";

export default function ScrollProgress() {
  const indicator = useRef(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll(root block)")) return undefined;

    const element = indicator.current;
    let distance = 0;
    const measure = () => {
      distance = document.documentElement.scrollHeight - window.innerHeight;
      update(window.scrollY);
    };
    const update = (y) => {
      element.style.setProperty("--page-progress", distance <= 0 ? 1 : clamp(y / distance));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.getElementById("root"));
    window.addEventListener("resize", measure, { passive: true });
    const unsubscribe = subscribe(({ y }) => update(y));

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      unsubscribe();
    };
  }, []);

  return <div className="scroll-progress" ref={indicator} aria-hidden="true" />;
}
