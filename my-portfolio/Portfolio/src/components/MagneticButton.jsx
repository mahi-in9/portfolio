import { useRef } from "react";
import { useSpring, animated, to } from "@react-spring/web";

// Tactile CTA button that subtly follows the pointer using react-spring physics.
export default function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  onClick,
  type = "button",
  ariaLabel,
}) {
  const ref = useRef(null);

  const [{ x, y, scale }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    config: { mass: 0.6, tension: 320, friction: 18 },
  }));

  const handleMove = (e) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    api.start({ x: dx, y: dy, scale: 1.03 });
  };

  const handleLeave = () => {
    api.start({ x: 0, y: 0, scale: 1 });
  };

  return (
    <animated.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: to(
          [x, y, scale],
          (tx, ty, s) => `translate3d(${tx}px, ${ty}px, 0) scale(${s})`
        ),
        willChange: "transform",
      }}
      className={className}
    >
      {children}
    </animated.button>
  );
}
