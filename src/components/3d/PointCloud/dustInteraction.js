export const DUST_CONTROLS = "a[href], button:not(:disabled), summary, [role='button'], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)";

// Pointer updates stay in memory until the renderer's next frame.
export const mouseDustTarget = { x: 0, y: 0, radius: 0, active: false };

export function setMouseDustTarget(x, y, active, radius = mouseDustTarget.radius) {
  Object.assign(mouseDustTarget, { x, y, active, radius });
}
