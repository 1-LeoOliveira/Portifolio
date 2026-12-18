"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Efeitos ligados ao scroll, montados uma vez no layout:
 * - barra de progresso de leitura no topo;
 * - revelação de elementos marcados com [data-reveal] quando entram na tela;
 * - botão "voltar ao topo" depois do primeiro scroll longo.
 */
export default function ScrollFx() {
  const barRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  // Barra de progresso + botão de topo
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      // Some perto do rodapé, que já tem o seu próprio "voltar ao topo".
      setShowTop(window.scrollY > window.innerHeight * 0.9 && window.scrollY < max - 140);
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

  // Revelação ao rolar
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-accent to-accent-2"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <a
        href="#topo"
        aria-label="Voltar ao topo"
        tabIndex={showTop ? 0 : -1}
        className={`fixed right-5 bottom-5 z-50 inline-flex h-11 items-center gap-2 rounded-md border border-line bg-surface/90 px-4 font-mono text-xs text-muted backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:translate-y-0 sm:right-8 sm:bottom-8 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span aria-hidden>↑</span> topo
      </a>
    </>
  );
}
