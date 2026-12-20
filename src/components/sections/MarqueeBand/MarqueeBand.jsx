import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import Button from "../../common/Button/Button";
import profileData from "../../../data/profileData";
import "./MarqueeBand.css";

const { marqueeLines } = profileData.home;
const loopLines = [...marqueeLines, ...marqueeLines];

export default function MarqueeBand() {
  const viewport = useRef(null);
  const track = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const ribbon = track.current;
    let intersects = false;
    const updatePlayback = () => {
      ribbon.toggleAttribute("data-on-screen", intersects && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(viewport.current);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, []);

  return (
    <div className="marquee container" data-reveal-skip>
      <div className="marquee-viewport" ref={viewport}>
        <p className="marquee-copy visually-hidden">{marqueeLines.join(" ")}</p>
        <div className="marquee-track" ref={track} data-paused={paused || undefined} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-run" key={copy}>
              {loopLines.map((line, index) => (
                <span className="marquee-line" key={index}>{line}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Button
        variant="icon"
        className="marquee-control"
        aria-label={paused ? "Resume marquee" : "Pause marquee"}
        onClick={() => setPaused((previous) => !previous)}
      >
        {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
      </Button>
    </div>
  );
}

