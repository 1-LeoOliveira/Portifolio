"use client";

import { sections } from "@/data/sections";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = sections.map((s) => s.id);

/** Índice lateral fixo (telas largas): mostra em que seção você está. */
export default function SectionIndex() {
  const active = useActiveSection(ids);

  return (
    <nav
      aria-label="Índice da página"
      className={`fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 transition-opacity duration-500 2xl:block ${
        active ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ol className="flex flex-col items-end gap-1 font-mono text-[11px]">
        {sections.map((s, i) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`group flex items-center gap-3 py-1.5 transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-foreground"
                }`}
              >
                <span
                  className={`transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {s.label.toLowerCase()}
                </span>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span
                  aria-hidden
                  className={`h-px transition-all duration-300 ${
                    isActive ? "w-8 bg-accent" : "w-4 bg-line group-hover:w-6 group-hover:bg-muted"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
