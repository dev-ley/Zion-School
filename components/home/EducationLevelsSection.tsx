
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const levels = [
  {
    number: "01",
    title: "Zion Kids",
    subtitle: "Infância e descobertas",
    description:
      "Um ambiente de acolhimento e descobertas, onde cada experiência contribui para os primeiros passos da aprendizagem.",
    href: "/segmentos/zion-kids",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Crianças em ambiente de aprendizagem",
    color: "bg-secondary",
  },
  {
    number: "02",
    title: "Fundamental I",
    subtitle: "Construindo conhecimentos",
    description:
      "Uma etapa de desenvolvimento das habilidades fundamentais, da curiosidade e da construção de uma base sólida de conhecimento.",
    href: "/segmentos/fundamental-1",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Estudantes em sala de aula",
    color: "bg-primary",
  },
  {
    number: "03",
    title: "Fundamental II",
    subtitle: "Ampliando horizontes",
    description:
      "Novos conhecimentos, desafios e experiências que incentivam o pensamento crítico e o desenvolvimento da autonomia.",
    href: "/segmentos/fundamental-2",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Alunos estudando em grupo",
    color: "bg-primary",
  },
  {
    number: "04",
    title: "Ensino Médio",
    subtitle: "Preparação para o futuro",
    description:
      "Uma jornada de aprofundamento acadêmico e amadurecimento, com foco nos próximos desafios da vida.",
    href: "/segmentos/ensino-medio",
    image:
     'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: "Jovens estudantes em ambiente escolar",
    color: "bg-secondary",
  },
];

export default function EducationLevelsSection() {
  return (
    <section className="relative overflow-hidden bg-surface-soft py-24 sm:py-32">
      <div className="container-custom">
        {/* Cabeçalho */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-secondary" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
              Nossa jornada educacional
            </span>
            <span className="h-[2px] w-10 bg-secondary" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Cada fase importa.
            <span className="block text-secondary">
              Cada aluno tem seu caminho.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
            Acompanhamos diferentes etapas da formação escolar, valorizando
            as particularidades de cada fase e incentivando o desenvolvimento
            de cada aluno.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map((level) => (
            <Link
              key={level.number}
              href={level.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Imagem */}
              <div className="relative h-[250px] overflow-hidden">
                <div
                  role="img"
                  aria-label={level.imageAlt}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${level.image}')` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary">
                  {level.number}
                </span>

                <h3 className="absolute bottom-5 left-5 right-5 font-heading text-2xl font-bold text-white">
                  {level.title}
                </h3>
              </div>

              {/* Conteúdo */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <span className={`h-1 w-7 rounded-full ${level.color}`} />
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                    {level.subtitle}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-7 text-text-secondary">
                  {level.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-primary/10 pt-5">
                  <span className="text-sm font-bold text-primary transition-colors group-hover:text-secondary">
                    Conheça o segmento
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/5 text-primary transition-all duration-300 group-hover:bg-secondary group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Frase inferior */}
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <span className="h-1 w-12 rounded-full bg-secondary" />
          <p className="font-heading text-base italic text-primary sm:text-lg">
            Uma trajetória de aprendizagem, valores e crescimento.
          </p>
        </div>
      </div>
    </section>
  );
}
