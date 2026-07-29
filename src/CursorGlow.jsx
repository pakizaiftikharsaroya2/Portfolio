import { useEffect, useRef } from "react";

/**
 * ─────────────────────────────────────────────────────────────
 *  CURSOR GLOW — v3, simple soft light
 * ─────────────────────────────────────────────────────────────
 */

export default function CursorGlow({ color = "#2dd4bf", size = 160 }) {
  const glowRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMove);

    let frame;
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;

      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate(${pos.current.x - size / 2}px, ${pos.current.y - size / 2}px)`;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, [size]);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        width: size,
        height: size,
        borderRadius: "9999px",
        background: `radial-gradient(circle, ${color}35 0%, ${color}00 72%)`,
        filter: "blur(18px)",
      }}
    />
  );
}
