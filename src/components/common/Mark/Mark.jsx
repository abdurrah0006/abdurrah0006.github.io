import { MARK_TEXT } from "../../../styles/designTokens";
import "./Mark.css";

function Mark({ className = "" }) {
  return <span className={`mark ${className}`} aria-hidden="true">{MARK_TEXT}</span>;
}

export default Mark;
