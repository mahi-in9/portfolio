import { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { clamp } from '../config/world';

// ─── BIKE CONTROLS HOOK ───────────────────────────────────────────────────────
// Handles all user input (mouse wheel, keyboard, touch).
// Produces smooth momentum-based movement via velocity physics.
// Call this hook once at the top level (in App.jsx or World.jsx).

export function useControls() {
  const journeyStarted = useStore(s => s.journeyStarted);
  const setProgress    = useStore(s => s.setProgress);
  const setIsMoving    = useStore(s => s.setIsMoving);

  // Physics state stored in refs (no re-renders on each frame)
  const state = useRef({
    targetProgress: 0,    // where we WANT to be
    currentProgress: 0,   // where we ARE (smoothed)
    velocity: 0,          // current speed
    raf: null,
  });

  useEffect(() => {
    if (!journeyStarted) return;

    const s = state.current;

    // ── Physics constants ──
    const WHEEL_FORCE   = 0.00018;  // how much each scroll tick adds
    const KEY_FORCE     = 0.0007;   // keyboard hold acceleration
    const MAX_VELOCITY  = 0.004;    // max speed cap
    const FRICTION      = 0.88;     // velocity decay per frame (0 = instant stop)
    const LERP_SPEED    = 0.055;    // how smoothly currentProgress chases target

    // ── Key hold tracking ──
    const keys = { forward: false, backward: false };

    const onWheel = (e) => {
      e.preventDefault();
      const force = e.deltaY * WHEEL_FORCE;
      s.velocity = clamp(s.velocity + force, -MAX_VELOCITY, MAX_VELOCITY);
    };

    const onKeyDown = (e) => {
      if (['ArrowDown', 's', 'S'].includes(e.key)) keys.forward = true;
      if (['ArrowUp',   'w', 'W'].includes(e.key)) keys.backward = true;
    };

    const onKeyUp = (e) => {
      if (['ArrowDown', 's', 'S'].includes(e.key)) keys.forward = false;
      if (['ArrowUp',   'w', 'W'].includes(e.key)) keys.backward = false;
    };

    // ── Touch support ──
    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchMove  = (e) => {
      const delta = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      s.velocity = clamp(s.velocity + delta * WHEEL_FORCE * 1.5, -MAX_VELOCITY, MAX_VELOCITY);
    };

    // ── Animation loop ──
    const tick = () => {
      // Apply keyboard force
      if (keys.forward)  s.velocity = clamp(s.velocity + KEY_FORCE, -MAX_VELOCITY, MAX_VELOCITY);
      if (keys.backward) s.velocity = clamp(s.velocity - KEY_FORCE, -MAX_VELOCITY, MAX_VELOCITY);

      // Decay velocity (friction)
      s.velocity *= FRICTION;
      if (Math.abs(s.velocity) < 0.00001) s.velocity = 0;

      // Advance target
      s.targetProgress = clamp(s.targetProgress + s.velocity, 0, 1);

      // Smooth current toward target
      s.currentProgress += (s.targetProgress - s.currentProgress) * LERP_SPEED;

      // Push to global store
      setProgress(s.currentProgress);
      setIsMoving(Math.abs(s.velocity) > 0.0001);

      s.raf = requestAnimationFrame(tick);
    };

    // ── Attach events ──
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup',   onKeyUp);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove',  onTouchMove,  { passive: true });

    s.raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup',   onKeyUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove',  onTouchMove);
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, [journeyStarted, setProgress, setIsMoving]);
}
