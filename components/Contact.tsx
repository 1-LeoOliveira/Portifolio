import { site } from "@/data/site";
import SocialLinks from "@/components/SocialLinks";
import SectionHeading from "@/components/SectionHeading";
import CopyEmail from "@/components/CopyEmail";

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <SectionHeading
          id="contato"
          title="Vamos conversar sobre o seu próximo projeto?"
          intro="Estou aberto a novas oportunidades como Desenvolvedor Full Stack e a projetos freelance. Manda uma mensagem."
        />

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 font-mono text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--accent)] active:translate-y-0"
          >
            enviar e-mail <span aria-hidden>→</span>
          </a>
          <CopyEmail email={site.email} />
        </div>

        <p data-reveal className="mt-6 font-mono text-sm text-muted">
          <span className="text-accent">$</span> {site.email} · {site.phone} · {site.location}
        </p>

        <div data-reveal>
          <SocialLinks className="mt-6 -ml-3" />
        </div>
      </div>
    </section>
  );
}
