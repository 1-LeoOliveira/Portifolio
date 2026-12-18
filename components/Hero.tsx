import { site } from "@/data/site";
import { currentJob } from "@/data/experience";
import SocialLinks from "@/components/SocialLinks";
import Typewriter from "@/components/Typewriter";

const roles = [
  site.role,
  "React · Next.js · TypeScript",
  "Node.js · APIs REST",
  "PostgreSQL · Docker",
] as const;

// Cada linha do terminal: pedaços com a cor de sintaxe de cada um.
type Token = { t: string; c?: "key" | "prop" | "str" | "num" | "comment" | "accent" | "muted" };

const stack = ["React", "Next.js", "TypeScript", "Node.js"];

const lines: Token[][] = [
  [{ t: "~/leonardo", c: "accent" }, { t: " $ ", c: "muted" }, { t: "cat perfil.ts" }],
  [],
  [{ t: "const", c: "key" }, { t: " dev " }, { t: "=", c: "key" }, { t: " {" }],
  [{ t: "  nome", c: "prop" }, { t: ": " }, { t: `"${site.name}"`, c: "str" }, { t: "," }],
  [{ t: "  cargo", c: "prop" }, { t: ": " }, { t: `"${currentJob.role}"`, c: "str" }, { t: "," }],
  [{ t: "  empresa", c: "prop" }, { t: ": " }, { t: `"${currentJob.company}"`, c: "str" }, { t: "," }],
  ...(currentJob.client
    ? [[{ t: "  alocado", c: "prop" as const }, { t: ": " }, { t: `"${currentJob.client}"`, c: "str" as const }, { t: "," }]]
    : []),
  [
    { t: "  stack", c: "prop" },
    { t: ": [" },
    ...stack.flatMap((s, i): Token[] => [
      { t: `"${s}"`, c: "str" },
      ...(i < stack.length - 1 ? [{ t: ", " }] : []),
    ]),
    { t: "]," },
  ],
  [{ t: "  desde", c: "prop" }, { t: ": " }, { t: String(site.since), c: "num" }, { t: "," }],
  [{ t: "};" }],
  [],
  [{ t: "~/leonardo", c: "accent" }, { t: " $ ", c: "muted" }],
];

const tokenColor: Record<NonNullable<Token["c"]>, string> = {
  key: "text-[var(--syn-key)]",
  prop: "text-[var(--syn-prop)]",
  str: "text-[var(--syn-str)]",
  num: "text-[var(--syn-num)]",
  comment: "text-[var(--syn-comment)]",
  accent: "text-accent",
  muted: "text-muted",
};

export default function Hero() {
  return (
    <section id="topo" className="relative -mt-16 overflow-hidden pt-16">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-5xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div data-enter className="min-w-0">
          <p
            style={{ "--i": 0 } as React.CSSProperties}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted"
          >
            <span className="pulse-dot" aria-hidden />
            <span>
              {currentJob.role} <span className="text-foreground">@ {currentJob.company.split(" ")[0]}</span>
              {currentJob.client && <> · {currentJob.client}</>}
            </span>
          </p>

          <p style={{ "--i": 1 } as React.CSSProperties} className="mt-8 font-mono text-sm text-muted">
            <span className="text-accent">$</span> whoami
          </p>
          <h1
            style={{ "--i": 2 } as React.CSSProperties}
            className="mt-2 text-5xl font-semibold tracking-tight sm:text-6xl"
          >
            {site.name}
          </h1>
          <p
            style={{ "--i": 3 } as React.CSSProperties}
            className="mt-4 min-h-[1.75em] font-mono text-lg text-accent sm:text-xl"
          >
            <span className="text-muted">{"> "}</span>
            <Typewriter words={roles} />
          </p>
          <p
            style={{ "--i": 4 } as React.CSSProperties}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {site.tagline}
          </p>

          <div style={{ "--i": 5 } as React.CSSProperties} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 font-mono text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--accent)] active:translate-y-0"
            >
              ver projetos <span aria-hidden>→</span>
            </a>
            <a
              href="#contato"
              className="inline-flex h-11 items-center rounded-md border border-line px-5 font-mono text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent active:translate-y-0"
            >
              entrar em contato
            </a>
          </div>

          <SocialLinks style={{ "--i": 6 } as React.CSSProperties} className="mt-9 -ml-3" />
        </div>

        <div data-enter className="min-w-0">
          <div
            style={{ "--i": 3 } as React.CSSProperties}
            className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
          >
            <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">perfil.ts — zsh</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-sm">
              <code>
                {lines.map((line, l) => (
                  <span
                    key={l}
                    className="term-line block min-h-6 whitespace-pre"
                    style={{ "--l": l } as React.CSSProperties}
                  >
                    {line.map((tok, k) => (
                      <span key={k} className={tok.c ? tokenColor[tok.c] : undefined}>
                        {tok.t}
                      </span>
                    ))}
                    {l === lines.length - 1 && <span className="caret" aria-hidden />}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>

        <a
          href="#sobre"
          className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] text-muted transition-colors hover:text-accent sm:flex"
        >
          role para explorar
          <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="scroll-cue-line absolute inset-0 bg-accent" />
          </span>
        </a>
      </div>
    </section>
  );
}
