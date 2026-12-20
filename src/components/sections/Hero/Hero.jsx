import { useRef } from "react";
import { FiArrowDown, FiRotateCw } from "react-icons/fi";
import Button from "../../common/Button/Button";
import Dial from "../../common/Dial/Dial";
import profileData from "../../../data/profileData";
import { useTheme } from "../../../context/theme";
import { readTime } from "../../../styles/designTokens";
import "./Hero.css";

function Hero() {
  const { motionReduced } = useTheme();
  const dial = useRef(null);
  const rotation = useRef({ angle: 0, animation: null });

  const spinDial = () => {
    const ring = dial.current.firstElementChild;
    const spin = rotation.current;
    const previous = spin.animation;
    const currentAngle = previous
      ? spin.angle - 156 + 156 * (previous.effect.getComputedTiming().progress ?? 1)
      : spin.angle;
    previous?.cancel();
    spin.angle = currentAngle + 156;
    ring.style.transform = "rotate(" + spin.angle + "deg)";
    const tokens = getComputedStyle(ring);
    spin.animation = ring.animate(
      [{ transform: "rotate(" + currentAngle + "deg)" }, { transform: ring.style.transform }],
      { duration: readTime(tokens, motionReduced ? "--duration-reduced" : "--duration-spin"), easing: tokens.getPropertyValue("--ease-spin").trim() }
    );
    window.dispatchEvent(new Event("portfolio:spin-dial"));
  };

  const scrollToAbout = () => {
    const about = document.getElementById("statement");
    about?.focus({ preventScroll: true });
    about?.scrollIntoView({ behavior: motionReduced ? "instant" : "smooth" });
  };

  return (
    <section className="hero" id="home" aria-labelledby="hero-name" data-reveal-skip data-dust-area>
      <Dial dialRef={dial} />
      <div className="hero-intro">
        <p className="hero-role">{profileData.title}</p>
        <h1 className="hero-name" id="hero-name">
          {profileData.firstName} <em>{profileData.lastName}</em>
        </h1>
        <div className="hero-actions">
          <Button to="/projects" variant="text" className="hero-action" data-magnetic>View work</Button>
          <Button to="/contact" variant="text" className="hero-action" data-magnetic>Contact me</Button>
        </div>
      </div>
      <div className="hero-foot">
        <p className="hero-status">{profileData.availability}</p>
        <Button variant="icon" className="hero-cue" onClick={scrollToAbout} aria-label="Scroll to About" data-magnetic>
          <FiArrowDown aria-hidden="true" />
        </Button>
        <Button variant="ghost" className="hero-spin-button" onClick={spinDial} data-magnetic>
          <FiRotateCw aria-hidden="true" />
          Spin dial
        </Button>
      </div>
    </section>
  );
}

export default Hero;
