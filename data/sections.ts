// Seções da página, na ordem em que aparecem. Usadas pelo menu, pelo índice
// lateral e pelos rótulos numerados ("01. sobre") de cada seção.
export const sections = [
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "destaque", label: "Destaque" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function sectionNumber(id: SectionId) {
  const index = sections.findIndex((s) => s.id === id);
  return String(index + 1).padStart(2, "0");
}
