import { experience, certifications } from "@/data/experience";
import SectionHeading from "@/components/SectionHeading";
import TimelineRail from "@/components/TimelineRail";

export default function Experience() {
  return (
    <section id="experiencia" className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
        <SectionHeading
          id="experiencia"
          title="Trajetória profissional"
          intro={`${experience.length} empresas desde 2016, do suporte técnico ao desenvolvimento full stack.`}
        />

        <div className="relative mt-14">
          <TimelineRail />
          <ol className="space-y-6">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} data-reveal className="relative pl-10">
                <span
                  aria-hidden
                  className="timeline-dot absolute top-7 left-0 h-[11px] w-[11px] rounded-full border-2 border-line bg-background"
                />
                <article
                  className={`rounded-xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                    job.current
                      ? "border-accent/40 bg-gradient-to-br from-accent/[.06] to-transparent hover:border-accent/70"
                      : "border-line bg-surface/50 hover:border-muted/40"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div>
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="mt-0.5 font-mono text-sm text-accent-2">
                        @ {job.company}
                        {job.client && <span className="text-muted"> · alocado no {job.client}</span>}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {job.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">
                          <span className="pulse-dot" aria-hidden />
                          cargo atual
                        </span>
                      )}
                      <span className="font-mono text-xs text-muted">{job.period}</span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden className="font-mono text-accent">
                          ▹
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <h3 data-reveal className="font-mono text-xs text-muted">
            {"// certificações"}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {certifications.map((cert, i) => (
              <li
                key={cert.name}
                data-reveal
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
                className="rounded-xl border border-line bg-surface/50 p-4 text-sm transition-colors hover:border-accent/50"
              >
                <p className="font-medium">{cert.name}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {cert.issuer} · {cert.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
