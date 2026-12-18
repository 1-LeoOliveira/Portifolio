import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

export default function Projects() {
  return (
    <section id="projetos" className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
        <SectionHeading
          id="projetos"
          title="Outros sistemas que construí"
          intro="Além dos projetos acima, também desenvolvi sites sob medida para pequenos negócios e criadores de conteúdo, com foco em performance e um processo de entrega rápido."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              data-reveal
              style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
