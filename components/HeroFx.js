"use client";

import { useEffect, useRef } from "react";

/**
 * Layered 3D-feel hero background: floating gradient orbs + a subtle
 * perspective grid, with gentle mouse parallax on fine-pointer devices.
 * Pure CSS transforms; disabled under prefers-reduced-motion.
 */
export default function HeroFx() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const section = el.closest(".hero");
    if (!section) return undefined;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return undefined;

    let raf = 0;
    const onMove = (event) => {
      const rect = section.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        section.style.setProperty("--mx", x.toFixed(3));
        section.style.setProperty("--my", y.toFixed(3));
      });
    };
    const onLeave = () => {
      section.style.setProperty("--mx", "0");
      section.style.setProperty("--my", "0");
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-fx" ref={ref} aria-hidden="true">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
      <span className="hero-grid-floor" />
    </div>
  );
}
