"use client";

import { useEffect, useState } from "react";

/**
 * Digita e apaga cada frase em sequência, com cursor piscando.
 * O texto completo fica disponível para leitores de tela.
 */
export default function Typewriter({ words }: { words: readonly string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let word = 0;
    let chars = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const current = words[word];
      if (deleting) {
        chars -= 1;
        setText(current.slice(0, chars));
        if (chars === 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, 28);
      } else {
        const next = words[word];
        chars += 1;
        setText(next.slice(0, chars));
        if (chars === next.length) {
          deleting = true;
          timer = setTimeout(step, 2400);
          return;
        }
        timer = setTimeout(step, 55);
      }
    };

    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="caret" />
      </span>
    </>
  );
}
