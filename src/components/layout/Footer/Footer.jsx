import { useLayoutEffect, useRef } from "react";
import { FiArrowUp, FiArrowUpRight, FiRotateCcw } from "react-icons/fi";
import { Link } from "react-router-dom";
import Button from "../../common/Button/Button";
import Dial from "../../common/Dial/Dial";
import profileData from "../../../data/profileData";
import navigationData from "../../../data/navigationData";
import contactData from "../../../data/contactData";
import { useTheme } from "../../../context/theme";
import "./Footer.css";

export default function Footer({ onReplay }) {
  const { motionReduced } = useTheme();
  const signature = useRef(null);

  useLayoutEffect(() => {
    const line = signature.current;
    const name = line.firstElementChild;
    let frame = 0;
    const fit = () => {
      frame = 0;
      const width = name.getBoundingClientRect().width;
      if (!width || !line.clientWidth) return;
      const size = parseFloat(getComputedStyle(name).fontSize);
      const fitted = size * line.clientWidth / width;
      if (Math.abs(fitted - size) > .25) {
        line.style.setProperty("--footer-wordmark-size", `${fitted.toFixed(2)}px`);
      }
    };
    const resize = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(fit);
    });
    resize.observe(line);
    resize.observe(name);
    fit();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const backToTop = (event) => {
    if (event.detail === 0) document.querySelector(".navbar-logo")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: motionReduced ? "instant" : "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-directory">
          <div className="footer-profile">
            <h2>{profileData.firstName}<span aria-hidden="true">.</span></h2>
            <p className="footer-role">{profileData.title}</p>
            <p className="footer-bio">{profileData.description}</p>
            <p className="footer-status">{profileData.availability}</p>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2 className="eyebrow" id="footer-navigation">Navigation</h2>
            <ul className="footer-links">
              {navigationData.map(({ label, path }) => (
                <li key={path}><Link to={path} className="interactive-link">{label}</Link></li>
              ))}
              <li><a className="interactive-link" href="/V1/">Portfolio V1</a></li>
              <li><a className="interactive-link" href="/V2/">Portfolio V2</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow" id="footer-connect">Connect</h2>
            <ul className="footer-links footer-contact" aria-labelledby="footer-connect">
              <li className="footer-email"><a className="interactive-link" href={`mailto:${contactData.email}`}>{contactData.email}</a></li>
              {contactData.socialLinks.filter(({ id }) => id !== "email").map(({ id, label, url }) => (
                <li key={id}>
                  <a className="interactive-link" href={url} target="_blank" rel="noreferrer">
                    {label}<FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <p className="footer-tagline">{profileData.tagline.replace(/\.$/, "")}</p>
          <div className="footer-tools">
            <Button variant="ghost" onClick={backToTop}><FiArrowUp aria-hidden="true" /> Back to top</Button>
            <Button variant="ghost" onClick={onReplay}><FiRotateCcw aria-hidden="true" /> Replay</Button>
          </div>
        </div>

        <div className="footer-artwork" data-dust-area>
          <div className="footer-visual" aria-hidden="true">
            <Dial deferred />
          </div>
          <p className="footer-signature" ref={signature}>
            <span>{profileData.firstName} <em>{profileData.lastName}</em></span>
          </p>
        </div>
      </div>
    </footer>
  );
}
