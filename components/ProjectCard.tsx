import type { Project } from "@/data/projects";

function FolderIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.38a1.5 1.5 0 0 1 1.06.44L11.5 8h8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.link ?? project.repo;

  const card = (
    <div className="flex h-full flex-col rounded-xl border border-line bg-surface/50 p-6 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/50 group-hover:bg-surface">
      <div className="flex items-start justify-between">
        <FolderIcon />
        {href && (
          <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
            {project.repo ? "repo" : "site"} ↗
          </span>
        )}
      </div>
      <h3 className="mt-5 text-lg font-semibold transition-colors group-hover:text-accent">
        {project.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-accent-2">{project.tagline}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </div>
  );

  if (!href) return <div className="group h-full">{card}</div>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — ${project.repo ? "ver repositório" : "ver projeto"}`}
      className="group block h-full rounded-xl"
    >
      {card}
    </a>
  );
}
