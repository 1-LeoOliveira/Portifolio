import { sections, sectionNumber, type SectionId } from "@/data/sections";

export default function SectionHeading({
  id,
  title,
  intro,
}: {
  id: SectionId;
  title: string;
  intro?: string;
}) {
  const label = sections.find((s) => s.id === id)?.label ?? id;

  return (
    <div data-reveal>
      <p className="flex items-center gap-4 font-mono text-sm text-accent">
        <span className="shrink-0 whitespace-nowrap">
          <span className="text-muted">{"// "}</span>
          {sectionNumber(id)}. {label.toLowerCase()}
        </span>
        <span aria-hidden className="h-px w-full max-w-56 bg-line" />
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
