import { useEffect, useLayoutEffect, useRef } from "react";
import Dial from "../Dial/Dial";
import createIntroDust, { rotateIntro, smooth } from "./introDust";
import { useTheme } from "../../../context/theme";
import { clamp, mix } from "../../../hooks/scrollEngine";
import profileData from "../../../data/profileData";
import { readTime } from "../../../styles/designTokens";
import "./Intro.css";

const between = (time, from, to) => clamp((time - from) / (to - from));

function dialDestination(root, dial, site) {
  const bounds = root.getBoundingClientRect();
  const target = site?.querySelector("main [data-particle-dial]")?.getBoundingClientRect();
  const initialSize = Math.max(1, dial.offsetWidth);

  if (target?.width && target.bottom > bounds.top && target.top < bounds.bottom) {
    return {
      x: target.left + target.width / 2 - (bounds.left + bounds.width / 2),
      y: target.top + target.height / 2 - (bounds.top + bounds.height / 2),
      scale: Math.max(1, target.width / initialSize)
    };
  }

  return { x: 0, y: 0, scale: Math.hypot(bounds.width, bounds.height) / initialSize };
}

export default function Intro({ siteRef, onReveal, onEnd }) {
  const { motionReduced } = useTheme();
  const overlay = useRef(null);
  const dial = useRef(null);
  const canvas = useRef(null);
  const name = useRef(null);
  const progress = useRef(null);
  const skip = useRef(null);
  const skipRequested = useRef(false);
  const mountedAt = useRef(0);

  useLayoutEffect(() => {
    mountedAt.current = performance.now();
    skip.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    let previous = Math.max(mountedAt.current, performance.now() - 80);
    const root = overlay.current;
    const art = dial.current;
    const tokens = getComputedStyle(root);
    const traceEnd = readTime(tokens, "--duration-intro-trace");
    const countEnd = readTime(tokens, "--duration-intro-count-end");
    const nameEnd = readTime(tokens, "--duration-intro-name-end");
    const holdEnd = readTime(tokens, "--duration-intro-hold-end");
    const disperseEnd = readTime(tokens, "--duration-intro-dispersal-end");
    const counterFade = readTime(tokens, "--duration-intro-counter-fade");
    const counterAppear = readTime(tokens, "--duration-intro-counter-appear");
    const handoffDuration = readTime(tokens, "--duration-intro-handoff");
    const skipDuration = readTime(tokens, "--duration-intro-skip");
    const reducedHold = readTime(tokens, "--duration-intro-still");
    const reducedFade = readTime(tokens, "--duration-intro-fade");
    const orbitDuration = readTime(tokens, "--duration-intro-orbit");
    const orbitSpeed = 2 * Math.PI / orbitDuration;
    const counter = progress.current;
    const dust = motionReduced ? null : createIntroDust(canvas.current, art, name.current, orbitDuration);
    const spin = motionReduced ? null : rotateIntro(art, orbitDuration, (performance.now() - previous) * orbitSpeed);
    let active = true;
    let frame = 0;
    let elapsed = 0;
    let exit;
    let percent = -1;
    let phase;
    let prepId = 0;
    let prepared = false;
    const requestPrep = window.requestIdleCallback?.bind(window) ?? ((callback) => window.setTimeout(callback, 80));
    const cancelPrep = window.cancelIdleCallback?.bind(window) ?? ((id) => window.clearTimeout(id));

    const setPhase = (next) => {
      if (next === phase) return;
      phase = next;
      root.dataset.phase = next;
      counter?.setAttribute("aria-hidden", next === "count" ? "false" : "true");
    };

    const measure = (refreshFont = false) => {
      if (active && !exit) root.toggleAttribute("data-solid-name", !dust?.measure(refreshFont));
    };

    root.style.opacity = "";
    art.style.transform = "";
    setPhase(motionReduced ? "still" : "trace");

    if (!motionReduced) {
      measure();
      if (document.fonts?.status === "loading") {
        document.fonts.ready.then(() => { if (prepared && elapsed < countEnd - 250) measure(true); });
      }
    }

    const resize = dust && new ResizeObserver(() => measure());
    resize?.observe(root);

    const paint = (time) => {
      const gathering = between(time, 0, traceEnd);
      const count = between(time, traceEnd, countEnd);
      const form = between(time, countEnd, nameEnd);
      const disperse = smooth(between(time, holdEnd, disperseEnd));
      const nameOpacity = smooth(form) * (1 - disperse);
      const counterOpacity = smooth(between(time, traceEnd - counterAppear, traceEnd)) *
        (1 - smooth(between(time, countEnd, countEnd + counterFade)));
      const angle = (spin?.currentTime ?? time) * orbitSpeed;

      if (time < traceEnd) setPhase("trace");
      else if (time <= countEnd + counterFade) setPhase("count");
      else if (time <= holdEnd) setPhase("name");
      else setPhase("disperse");

      if (dust && !prepared && !prepId && time >= traceEnd && time < countEnd) {
        prepId = requestPrep(() => {
          prepId = 0;
          if (!active || exit || elapsed >= countEnd) return;
          measure(true);
          prepared = true;
        }, { timeout: 500 });
      }

      const value = Math.floor(count * 100);
      if (value !== percent) {
        percent = value;
        counter.textContent = `${value}%`;
        counter.setAttribute("aria-valuenow", String(value));
        art.style.setProperty("--intro-fill", `${value}%`);
      }
      art.style.setProperty("--intro-trace", `${smooth(gathering) * 100}%`);
      art.style.setProperty("--intro-ink", String(1 - .68 * smooth(form)));
      root.style.setProperty("--intro-counter-opacity", String(counterOpacity));
      root.style.setProperty("--intro-name-opacity", String(nameOpacity));
      dust?.draw(angle, gathering, form, disperse, mix(.38, 1, gathering));
    };

    const handoff = (skipped, deadline) => {
      const duration = skipped ? skipDuration : motionReduced ? reducedFade : handoffDuration;
      const rotation = (spin?.currentTime ?? 0) * orbitSpeed;
      spin?.cancel();
      dust?.setHidden(true);
      setPhase("handoff");

      const timing = { duration, fill: "forwards" };
      const fade = root.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, easing: tokens.getPropertyValue("--ease-fade").trim() });
      exit = [fade];

      if (!motionReduced) {
        const { x, y, scale } = dialDestination(root, art, siteRef.current);
        const end = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        exit.push(art.animate([
          { transform: `rotate(${rotation}rad)`, easing: tokens.getPropertyValue("--ease-out").trim() },
          { offset: .8, transform: `${end} rotate(${rotation + .027}rad)` },
          { transform: `${end} rotate(${rotation + .033}rad)` }
        ], timing));
      }

      if (!skipped) exit.forEach((animation) => { animation.currentTime = elapsed - deadline; });
      onReveal();
      fade.finished.then(() => { if (active) onEnd(); }, () => {});
    };

    const step = () => {
      frame = 0;
      const time = performance.now();
      if (previous !== undefined) elapsed += time - previous;
      previous = time;

      if (!motionReduced) paint(Math.min(elapsed, disperseEnd));
      const deadline = motionReduced ? reducedHold : disperseEnd;
      if (skipRequested.current || elapsed >= deadline) {
        handoff(skipRequested.current, deadline);
        return;
      }

      frame = requestAnimationFrame(step);
    };

    const syncVisibility = () => {
      cancelAnimationFrame(frame);
      previous = document.hidden ? undefined : performance.now();
      if (exit) {
        exit.forEach((animation) => { if (document.hidden) animation.pause(); else animation.play(); });
        return;
      }
      if (document.hidden) spin?.pause();
      else spin?.play();
      dust?.setHidden(document.hidden);
      if (previous !== undefined) frame = requestAnimationFrame(step);
    };
    const preventScroll = (event) => event.preventDefault();

    if (document.hidden) {
      previous = undefined;
      spin?.pause();
    }
    else frame = requestAnimationFrame(step);
    document.addEventListener("visibilitychange", syncVisibility);
    root.addEventListener("wheel", preventScroll, { passive: false });

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      if (prepId) cancelPrep(prepId);
      resize?.disconnect();
      spin?.cancel();
      exit?.forEach((animation) => animation.cancel());
      dust?.dispose();
      root.removeEventListener("wheel", preventScroll);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [motionReduced, onEnd, onReveal, siteRef]);

  function handleKey(event) {
    if (event.key === "Escape") skipRequested.current = true;
    if (["Tab", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
    }
  }

  return (
    <div
      ref={overlay}
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      data-simple={motionReduced || undefined}
      onKeyDown={handleKey}
    >
      {!motionReduced && <canvas ref={canvas} className="intro-dust" aria-hidden="true" />}
      <div ref={dial} className="intro-dial" aria-hidden="true">
        <div className="intro-engraving"><Dial still /></div>
        <span className="intro-trace" />
        <span className="intro-fill" />
      </div>
      {!motionReduced && (
        <span ref={progress} className="intro-progress" role="progressbar" aria-label="Introduction progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-hidden="true">
          0%
        </span>
      )}
      <p ref={name} className="intro-name" aria-hidden="true">
        {profileData.firstName} <em>{profileData.lastName}</em>
      </p>
      <button ref={skip} className="button button-ghost intro-skip" type="button" onClick={() => { skipRequested.current = true; }}>Skip</button>
    </div>
  );
}
