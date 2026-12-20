import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import Mark from "../../common/Mark/Mark";
import navigationData from "../../../data/navigationData";
import { useTheme } from "../../../context/theme";
import { readTime } from "../../../styles/designTokens";
import "./Navbar.css";

const waveOffsets = [0, 16, 32, 48, 64, 80, 96, 112];
const coverFrames = [
  { opacity: 0, clipPath: "inset(0 0 100% 100% round var(--radius-surface))" },
  { opacity: 1, clipPath: "inset(0 0 0 0 round var(--radius-surface))" }
];
const waveFrames = [
  { opacity: 0, transform: "translate3d(22%, 17%, 0) rotate(-13deg) scale(.9)" },
  { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" }
];

function ModeButton({ isDark, onClick }) {
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="button button-icon navbar-icon" onClick={onClick} aria-label={label} data-magnetic>
      {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dock = useRef(null);
  const menuButton = useRef(null);
  const closeButton = useRef(null);
  const panel = useRef(null);
  const waves = useRef(null);
  const playMenu = useRef(null);
  const { mode, motionReduced, toggleDarkMode } = useTheme();
  const isDark = mode === "dark";

  const closeMenu = () => {
    setMenuOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    const tokens = getComputedStyle(panel.current);
    const duration = readTime(tokens, "--duration-menu");
    const timing = { duration, easing: tokens.getPropertyValue("--ease-out").trim(), fill: "both" };
    const animations = [panel.current.animate(coverFrames, timing), waves.current.animate(waveFrames, timing)];
    animations.forEach((animation) => {
      animation.pause();
      animation.currentTime = 0;
    });
    playMenu.current = (open, reduced) => {
      const end = open ? duration : 0;
      for (const animation of animations) {
        if (reduced || animation.currentTime === end) {
          animation.pause();
          animation.currentTime = end;
        } else {
          animation.updatePlaybackRate(open ? 1 : -1);
          animation.play();
        }
      }
    };
    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  useLayoutEffect(() => {
    playMenu.current?.(menuOpen, motionReduced);
  }, [menuOpen, motionReduced]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    closeButton.current?.focus({ preventScroll: true });

    const onPointerDown = (event) => {
      if (!dock.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event) => { if (event.key === "Escape") closeMenu(); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const focusContent = () => document.getElementById("main-content")?.focus({ preventScroll: true });

  const selectPage = (event) => {
    setMenuOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    requestAnimationFrame(focusContent);
  };

  return (
    <div className="navbar">
      <div className="navbar-container">
        <a
          className="skip-link"
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("main-content")?.focus();
          }}
        >
          Skip to content
        </a>
        <Link to="/" className="navbar-logo" onClick={selectPage} aria-label="Abdur Rahman, home" data-magnetic>
          <Mark className="navbar-logo-mark" />
        </Link>

        <div className="navbar-dock" ref={dock}>
          <div className="navbar-actions" role="group" aria-label="Site controls">
            <button
              type="button"
              className="button button-icon navbar-icon"
              ref={menuButton}
              onClick={menuOpen ? closeMenu : () => setMenuOpen(true)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              data-magnetic
            >
              <FiMenu aria-hidden="true" />
            </button>
            <ModeButton isDark={isDark} onClick={toggleDarkMode} />
          </div>

          <div className="navbar-panel" ref={panel} inert={!menuOpen} aria-hidden={!menuOpen}>
            <div className="navbar-wave-layer" aria-hidden="true">
              <svg className="navbar-waves" ref={waves} viewBox="0 0 440 440" focusable="false">
                {waveOffsets.map((offset) => (
                  <path
                    key={offset}
                    transform={`translate(0 ${offset})`}
                    d="M-18 344C85 374 96 260 188 226S294 289 346 203 384 126 464 106"
                  />
                ))}
              </svg>
            </div>
            <div className="navbar-panel-actions">
              <ModeButton isDark={isDark} onClick={toggleDarkMode} />
              <button type="button" className="button button-icon navbar-icon" ref={closeButton} onClick={closeMenu} aria-label="Close navigation" data-magnetic>
                <FiX aria-hidden="true" />
              </button>
            </div>
            <nav id="primary-navigation" aria-label="Primary">
              {navigationData.map(({ path, label }) => (
                <NavLink key={path} to={path} end={path === "/"} className="navbar-link" onClick={selectPage} data-magnetic>
                  <span>{label}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
