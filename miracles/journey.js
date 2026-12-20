/* A transition belongs to the scene's paint loop. Sample once before painting
   either layer. Travel is time, pose is distance. Reversing retraces every pose. */
function sceneJourney({ duration, paint, settled, reduced = false }) {
  let t = 0, target = 0, last = null, changed = true;
  const clamp = x => Math.max(0, Math.min(1, x));
  function seek(x) { t = target = clamp(x); last = null; changed = true; }
  function to(end) { target = end ? 1 : 0; last = null; changed = true; }
  function frame(now) {
    if (!changed && t === target) return false;
    changed = false;
    const dt = last == null ? 0 : Math.max(0, Math.min(64, now - last));
    last = now;
    const delta = target - t;
    t = reduced || Math.abs(delta) <= dt / duration ? target : t + Math.sign(delta) * dt / duration;
    // Quintic smootherstep has zero velocity and acceleration at both ends.
    paint(t*t*t*(10 + t*(-15 + 6*t)), t);
    if (t === target && (t === 0 || t === 1)) settled(t);
    return true;
  }
  return { frame, seek, to, invalidate() { changed = true; }, get time() { return t; }, get target() { return target; } };
}
