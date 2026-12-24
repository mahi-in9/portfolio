import { useRef, useState } from "react";
import { useSpring, animated, to } from "@react-spring/web";

// Reusable 3D spring tilt card with a cursor-tracked champagne glare sheen.
// Automatically stays flat on touch devices and when reduced motion is preferred.
export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 8,
  scale = 1.02,
  glare = true,
}) {
  const cardRef = useRef(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const [{ rotateX, rotateY, cardScale }, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    cardScale: 1,
    config: { mass: 1, tension: 220, friction: 24 },
  }));

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return finePointer && !reduced;
  };

  const handlePointerMove = (e) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rX = (0.5 - py) * 2 * maxTilt;
    const rY = (px - 0.5) * 2 * maxTilt;

    api.start({ rotateX: rX, rotateY: rY, cardScale: scale });
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 1 });
    }
  };

  const handlePointerLeave = () => {
    api.start({ rotateX: 0, rotateY: 0, cardScale: 1 });
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <animated.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: to(
          [rotateX, rotateY, cardScale],
          (rx, ry, s) =>
            `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`
        ),
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(229, 192, 123, 0.16), transparent 65%)`,
          }}
        />
      )}
    </animated.div>
  );
}
