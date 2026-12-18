import Image from "next/image";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 font-mono text-xs text-muted">
        <p className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={526}
            height={330}
            className="h-7 w-auto mix-blend-screen"
          />
          <span>
          <span className="text-[var(--syn-comment)]">{"// "}</span>© {new Date().getFullYear()}{" "}
          {site.name} · construído com Next.js e Tailwind CSS
          </span>
        </p>
        <a
          href="#topo"
          className="inline-flex h-11 items-center gap-1 transition-colors hover:text-accent"
        >
          voltar ao topo <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}
