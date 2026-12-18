import Image from "next/image";
import { featuredSystems } from "@/data/projects";
import SectionHeading from "@/components/SectionHeading";

function BrowserBar({ url }: { url?: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      {url && (
        <span className="ml-3 truncate rounded bg-background px-3 py-0.5 font-mono text-[11px] text-muted">
          {url.replace(/^https?:\/\//, "")}
        </span>
      )}
    </div>
  );
}

export default function FeaturedHighlight() {
  return (
    <section id="destaque" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
        <SectionHeading id="destaque" title="Sistemas para aviação" />

        <div className="mt-14 space-y-24">
          {featuredSystems.map((group) => (
            <div key={group.slug}>
              <div data-reveal>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-2xl font-semibold tracking-tight">{group.name}</h3>
                  {group.link && (
                    <a
                      href={group.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-accent underline-offset-4 hover:underline"
                    >
                      {group.link.replace(/^https?:\/\//, "")} ↗
                    </a>
                  )}
                </div>
                <p className="mt-1 font-mono text-sm text-accent-2">{group.tagline}</p>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted">{group.description}</p>
              </div>

              {group.image && (
                <div
                  data-reveal
                  className="group mt-8 overflow-hidden rounded-xl border border-line bg-[#0d1526]"
                >
                  <BrowserBar url={group.link} />
                  <div className="relative aspect-[3/2] w-full overflow-hidden sm:aspect-[2/1]">
                    <Image
                      src={group.image}
                      alt={`Captura de tela — ${group.name}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(min-width: 1024px) 976px, 100vw"
                    />
                  </div>
                </div>
              )}

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {group.cards.map((project, i) => (
                  <article
                    key={project.slug}
                    data-reveal
                    style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
                  >
                    {project.image && (
                      <>
                        <BrowserBar url={project.link} />
                        <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#0d1526]">
                          <Image
                            src={project.image}
                            alt={`Captura de tela — ${project.name}`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            sizes="(min-width: 640px) 50vw, 100vw"
                          />
                        </div>
                      </>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-lg font-semibold">{project.name}</h4>
                        {project.status && (
                          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">
                            <span className="pulse-dot" aria-hidden />
                            {project.status.toLowerCase()}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent-2">{project.tagline}</p>
                      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1 font-mono text-sm text-accent underline-offset-4 hover:underline"
                        >
                          abrir site <span aria-hidden>→</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
