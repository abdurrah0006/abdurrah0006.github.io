import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ScrollToTop from "../../common/ScrollToTop/ScrollToTop";
import ScrollProgress from "../../common/ScrollProgress/ScrollProgress";
import CustomCursor from "../../common/CustomCursor/CustomCursor";
import Intro from "../../common/Intro/Intro";
import { useTheme } from "../../../context/theme";
import useAutoReveal from "../../../hooks/useAutoReveal";
import useMagnetism from "../../../hooks/useMagnetism";

const PointCloud = lazy(() => import("../../3d/PointCloud/PointCloud"));
const INTRO_KEY = "portfolio-atelier-intro-seen";

function firstIntro() {
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

export default function MainLayout() {
  const { pathname } = useLocation();
  const { motionReduced } = useTheme();
  const [playing, setPlaying] = useState(firstIntro);
  const [cloudStarted, setCloudStarted] = useState(!playing);
  const [introRun, setIntroRun] = useState(0);
  const [revealing, setRevealing] = useState(false);
  const site = useRef(null);
  const played = useRef(playing);

  useAutoReveal(pathname, motionReduced);
  useMagnetism(motionReduced, pathname);

  useEffect(() => {
    if (playing) {
      played.current = true;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // The intro can still play when session storage is unavailable.
      }
    } else if (played.current) {
      played.current = false;
      site.current?.querySelector(".navbar-logo")?.focus({ preventScroll: true });
    }
  }, [playing]);

  const revealIntro = useCallback(() => setRevealing(true), []);
  const endIntro = useCallback(() => {
    setCloudStarted(true);
    setPlaying(false);
  }, []);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setRevealing(false);
    setIntroRun((run) => run + 1);
    setPlaying(true);
  };

  return (
    <>
      <Suspense fallback={null}>
        {cloudStarted && <PointCloud covered={playing && !revealing} />}
      </Suspense>
      <ScrollToTop />
      <ScrollProgress />
      <CustomCursor />
      {playing && <Intro key={introRun} siteRef={site} onReveal={revealIntro} onEnd={endIntro} />}

      <div className="site-content" ref={site} inert={playing}>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer onReplay={replay} />
      </div>
    </>
  );
}
