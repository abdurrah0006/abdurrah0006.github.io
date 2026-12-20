import OrbitPattern from "../OrbitPattern/OrbitPattern";
import "./Dial.css";

export default function Dial({ variant = "home", dialRef, still = false, deferred = false }) {
  return (
    <div ref={dialRef} className="dial" data-variant={variant} data-still={still || undefined} data-particle-dial aria-hidden="true">
      <div className="dial-spin">
        <div className="dial-track" />
        <div className="dial-track dial-track-inner" />
        <OrbitPattern calibrated deferred={deferred} />
      </div>
    </div>
  );
}
