import type { CSSProperties } from "react";
import { site } from "@/data/site";

const items = [
  { key: "github", label: "GitHub", href: site.socials.github },
  { key: "linkedin", label: "LinkedIn", href: site.socials.linkedin },
  { key: "instagram", label: "Instagram", href: site.socials.instagram },
  { key: "email", label: "E-mail", href: `mailto:${site.email}` },
] as const;

export default function SocialLinks({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <ul style={style} className={`flex flex-wrap items-center gap-x-1 gap-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item.key}>
          <a
            href={item.href}
            target={item.key === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group inline-flex h-11 items-center gap-1 rounded-md px-3 font-mono text-sm text-muted transition-colors hover:bg-surface hover:text-accent"
          >
            {item.label.toLowerCase()}
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
