"use client";

import { useEffect, useRef } from "react";

/**
 * Linha vertical da linha do tempo que se preenche conforme você rola
 * pela seção. Deve ficar dentro de um elemento com position: relative.
 */
export default function TimelineRail() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    const track = fill?.parentElement?.parentElement;
    if (!fill || !track) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      fill.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line">
      <div
        ref={fillRef}
        className="h-full w-full origin-top bg-gradient-to-b from-accent to-accent-2"
        style={{ transform: "scaleY(0)" }}
      />
    </div>
  );
}
