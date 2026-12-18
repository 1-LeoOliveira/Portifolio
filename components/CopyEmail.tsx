"use client";

import { useState } from "react";

/** Botão que copia o e-mail para a área de transferência. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-5 font-mono text-sm text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent active:translate-y-0"
    >
      <span aria-hidden>{copied ? "✓" : "⧉"}</span>
      <span aria-live="polite">{copied ? "e-mail copiado" : "copiar e-mail"}</span>
    </button>
  );
}
