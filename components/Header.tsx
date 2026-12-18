"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { sections } from "@/data/sections";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = sections.map((s) => s.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-line bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#topo"
          aria-label="Leonardo Oliveira — voltar ao topo"
          className="group flex items-center gap-3 font-mono text-sm font-medium tracking-tight"
        >
          {/* O fundo preto da logo some sobre o fundo escuro com mix-blend: screen. */}
          <Image
            src="/logo.png"
            alt=""
            width={526}
            height={330}
            priority
            className="h-9 w-auto mix-blend-screen transition-[filter] duration-300 group-hover:brightness-125"
          />
          <span className="hidden sm:inline">
            <span className="text-accent">~/</span>
            <span className="transition-colors group-hover:text-accent">leonardo-oliveira</span>
            <span aria-hidden className="ml-0.5 text-accent motion-safe:animate-pulse">
              _
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {sections.map((link, i) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                <span className="text-accent">{String(i + 1).padStart(2, "0")}.</span>{" "}
                {link.label.toLowerCase()}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-line md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 h-0.5 w-4 bg-foreground transition-all duration-300 ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute top-[5px] left-0 h-0.5 w-4 bg-foreground transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-4 bg-foreground transition-all duration-300 ${
                open ? "top-[5px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal (celular)"
          className="flex h-[calc(100svh-4rem)] flex-col gap-1 border-t border-line px-6 py-6 md:hidden"
        >
          {sections.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-md px-2 py-3 font-mono text-lg transition-colors hover:bg-surface ${
                active === link.id ? "text-foreground" : "text-muted"
              }`}
            >
              <span className="text-accent">{String(i + 1).padStart(2, "0")}.</span>{" "}
              {link.label.toLowerCase()}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
