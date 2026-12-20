import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "../../../context/theme";
import { clamp, subscribe, wake } from "../../../hooks/scrollEngine";
import createPointCloud from "./createPointCloud";
import { FOOTER_DIAL_SHAPE } from "./shaders";
import "./PointCloud.css";

const SECTION_SELECTOR = "section:not(section section)";
const DIAL = { shape: 0 };
const AURORA = { shape: 1 };
const TEXT = 8;

function readDial(element, scrollY, radius) {
  const rect = element?.getBoundingClientRect();
  if (!rect?.width) return null;
  const top = rect.top + scrollY;
  return { top, x: rect.left + rect.width / 2, y: top + rect.height / 2, r: rect.width * radius };
}

function readTrack(main, footerDial) {
  const sections = Array.from(main.querySelectorAll(SECTION_SELECTOR));
  const scrollY = window.scrollY;
  const titles = [];

  sections.forEach((section) => {
    const heading = section.querySelector("[data-particle-title], h2, h1");
    if (!heading || section.querySelector("[data-particle-dial]")) return;

    const rect = heading.getBoundingClientRect();
    titles.push({
      heading,
      shape: TEXT,
      left: rect.left,
      top: rect.top + scrollY,
      width: rect.width,
      height: rect.height
    });
  });

  const radius = .5 - parseFloat(getComputedStyle(main).getPropertyValue("--dial-inset")) / 100;
  const dial = readDial(main.querySelector("[data-particle-dial]"), scrollY, radius);
  const footer = readDial(footerDial, scrollY, radius);
  if (footer) titles.push({ ...footer, shape: FOOTER_DIAL_SHAPE });
  return { titles, dial, footer };
}

function sampleTrack(titles, y, vh, maxY, reduced) {
  let from = DIAL;

  for (let index = 0; index < titles.length; index += 1) {
    const title = titles[index];
    const start = Math.max(0, title.top - vh * .96);
    if (y < start) break;
    if (title.shape === FOOTER_DIAL_SHAPE) {
      const end = Math.min(start + vh * .55, maxY);
      if (reduced || y >= end) return [title, title, 0];
      return [from, title, clamp((y - start) / (end - start))];
    }
    if (reduced) {
      from = AURORA;
      continue;
    }

    const nextStart = (titles[index + 1]?.top ?? Infinity) - vh * .96;
    const span = Math.max(1, Math.min(vh * 1.08, nextStart - start));
    const gather = Math.max(start + 1, Math.min(start + span * .49, maxY));
    const hold = Math.max(gather, start + span * .64);
    const leave = Math.max(hold + 1, start + span * .84);
    if (y < gather) return [from, title, clamp((y - start) / (gather - start))];
    if (y <= hold) return [title, title, 0];
    if (y < leave) return [title, AURORA, clamp((y - hold) / (leave - hold))];
    from = AURORA;
  }
  return [from, from, 0];
}

export default function PointCloud({ covered }) {
  const ref = useRef(null);
  const cloud = useRef(null);
  const isCovered = useRef(covered);
  const { pathname } = useLocation();
  const { mode, motionReduced } = useTheme();

  useEffect(() => {
    let scene;
    try {
      scene = createPointCloud(ref.current);
      cloud.current = scene;
    } catch {
      // The dial and page remain available if WebGL cannot initialize.
      return undefined;
    }
    return () => {
      scene?.dispose();
      cloud.current = null;
    };
  }, []);

  useEffect(() => {
    isCovered.current = covered;
    cloud.current?.setCovered(covered);
    if (!covered) wake();
  }, [covered]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const style = getComputedStyle(ref.current);
      cloud.current?.palette(
        style.getPropertyValue("--color-text-muted").trim(),
        style.getPropertyValue("--color-accent").trim(),
        style.getPropertyValue("--color-dust-warm").trim()
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  useEffect(() => {
    const scene = cloud.current;
    const main = document.getElementById("main-content");
    if (!scene || !main) return undefined;

    const footer = document.querySelector("footer");
    const footerDial = footer?.querySelector("[data-particle-dial]");
    scene.motionOff(motionReduced);
    let track;
    let maxY;
    let active = true;
    let frame = 0;
    let idle = 0;
    let fontsReady = false;
    let scrollY = window.scrollY;
    let viewportHeight = window.innerHeight;
    let velocity = 0;
    let currentShapes = [];
    let morphing = false;
    const requestPrep = window.requestIdleCallback?.bind(window) ??
      ((callback) => window.setTimeout(callback, 60));
    const cancelPrep = window.cancelIdleCallback?.bind(window) ?? ((id) => window.clearTimeout(id));

    const needsSample = (marker) => marker.heading && !scene.hasHeading(marker);
    const nextHeading = () => {
      const current = currentShapes.find(needsSample);
      if (current || morphing || Math.abs(velocity) > 2) return current;
      return track.titles.find((marker) => marker.top >= scrollY &&
        marker.top < scrollY + viewportHeight * 4 && needsSample(marker));
    };

    // Prepare upcoming glyphs one at a time in idle time. Scroll updates can
    // then bind ready buffers without measuring or rasterizing any text.
    const prepareNext = () => {
      if (motionReduced || isCovered.current || !fontsReady || idle || document.hidden) return;
      const upcoming = nextHeading();
      if (!upcoming) return;
      idle = requestPrep(() => {
        idle = 0;
        if (!active || isCovered.current || document.hidden) return;
        // A slow renderer may leave no idle time. Finish previously queued
        // work by its deadline even if the scroll has already started.
        const heading = currentShapes.find(needsSample) ??
          track.titles.find((marker) => marker.heading === upcoming.heading && needsSample(marker));
        if (!heading) return;
        scene.prepareHeading(heading);
        update(scrollY, viewportHeight);
      }, { timeout: 140 });
    };

    const update = (y, vh) => {
      scrollY = y;
      viewportHeight = vh;
      const [from, to, progress] = sampleTrack(track.titles, y, vh, maxY, motionReduced);
      scene.placeDials(
        from === DIAL || to === DIAL ? track.dial : undefined,
        from.shape === FOOTER_DIAL_SHAPE || to.shape === FOOTER_DIAL_SHAPE ? track.footer : undefined,
        y
      );
      currentShapes = [from, to];
      morphing = from !== to && progress > 0 && progress < 1;
      scene.morph(from, to, progress, y);
      prepareNext();
    };

    const measure = () => {
      frame = 0;
      track = readTrack(main, footerDial);
      maxY = document.documentElement.scrollHeight - window.innerHeight;
      update(window.scrollY, window.innerHeight);
    };

    const refresh = () => {
      if (active && !frame) frame = requestAnimationFrame(measure);
    };

    measure();
    const unsubscribe = subscribe(({ y, vh, velocity: nextVelocity }) => {
      velocity = nextVelocity;
      if (y !== scrollY || vh !== viewportHeight) update(y, vh);
      else prepareNext();
    });
    const resize = new ResizeObserver(refresh);
    resize.observe(main);
    main.querySelectorAll(SECTION_SELECTOR).forEach((section) => resize.observe(section));
    if (footer) resize.observe(footer);
    if (footerDial) resize.observe(footerDial);
    const dial = main.querySelector("[data-particle-dial]");
    if (dial) resize.observe(dial);
    document.fonts?.ready.then(() => {
      if (!active) return;
      fontsReady = true;
      scene.invalidateHeadings();
      refresh();
    });
    if (!document.fonts) {
      fontsReady = true;
      prepareNext();
    }
    document.addEventListener("visibilitychange", prepareNext);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      if (idle) cancelPrep(idle);
      document.removeEventListener("visibilitychange", prepareNext);
      resize.disconnect();
      unsubscribe();
    };
  }, [pathname, motionReduced]);

  return (
    <div className="point-cloud" aria-hidden="true">
      <canvas className="point-cloud-canvas" ref={ref} />
    </div>
  );
}
