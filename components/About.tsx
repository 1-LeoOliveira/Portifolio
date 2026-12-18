import { site } from "@/data/site";
import { experience, certifications } from "@/data/experience";
import { featuredSystems, projects } from "@/data/projects";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";

const stats = [
  { value: new Date().getFullYear() - site.since, suffix: "+", label: "anos em TI" },
  { value: experience.length, suffix: "", label: "empresas" },
  { value: featuredSystems.length + projects.length, suffix: "", label: "projetos aqui" },
  { value: certifications.length, suffix: "", label: "certificações" },
];

export default function About() {
  return (
    <section id="sobre" className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
        <SectionHeading id="sobre" title="Do requisito ao sistema em produção" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5 leading-relaxed text-muted">
            {site.bio.map((paragraph, i) => (
              <p key={paragraph} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                {paragraph}
              </p>
            ))}
            <p
              data-reveal
              className="rounded-md border border-line bg-surface p-4 font-mono text-[13px] leading-relaxed"
            >
              <span className="text-[var(--syn-comment)]">{"/* objetivo */"}</span>
              <br />
              <span className="text-foreground/90">{site.objective}</span>
            </p>
          </div>

          <div className="space-y-8">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal
                  style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                  className="bg-background p-5"
                >
                  <dt className="font-mono text-xs text-muted">{s.label}</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
                    <Counter to={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="rounded-xl border border-line bg-surface">
              <p className="border-b border-line px-5 py-3 font-mono text-xs text-muted">
                skills.json
              </p>
              <div className="space-y-4 p-5">
                {site.skills.map((group) => (
                  <div key={group.group}>
                    <h3 className="font-mono text-xs text-[var(--syn-prop)]">
                      &quot;{group.group}&quot;
                      <span className="text-muted">:</span>
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-line bg-background px-2 py-1 font-mono text-xs text-foreground/85 transition-colors hover:border-accent hover:text-accent"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal>
              <h3 className="font-mono text-xs text-muted">{"// competências"}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.competencies.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
