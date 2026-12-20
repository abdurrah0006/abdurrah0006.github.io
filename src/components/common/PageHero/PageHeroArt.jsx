import { useLocation } from "react-router-dom";
import Dial from "../Dial/Dial";
import "./PageHero.css";

const variants = new Set(["about", "projects", "experience", "resume", "contact"]);

export default function PageHeroArt() {
  const { pathname } = useLocation();
  const [, page, project] = pathname.split("/");
  const variant = project ? "project" : variants.has(page) ? page : "about";
  return <div className="inner-hero-art"><Dial variant={variant} /></div>;
}
