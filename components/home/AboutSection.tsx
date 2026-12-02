
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Sprout,
} from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "Excelência acadêmica",
    description:
      "Conhecimento, aprendizado e desenvolvimento intelectual como parte de uma formação consistente.",
  },
  {
    icon: Heart,
    title: "Princípios cristãos",
    description:
      "Valores fundamentados na fé cristã, orientando escolhas, atitudes e relacionamentos.",
  },
  {
    icon: Sprout,
    title: "Formação integral",
    description:
      "Atenção ao desenvolvimento intelectual, emocional, social e espiritual de cada aluno.",
  },
];

export default function AboutSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-background">
      {/* Detalhe decorativo */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full border-[45px] border-secondary/[0.04]" />

      <div className="container-custom relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Imagem */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-t-[180px] rounded-b-2xl bg-primary/10 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85')",
              }}
              role="img"
              aria-label="Ambiente escolar com alunos em atividade"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent" />
            </div>

            {/* Moldura decorativa */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-t-[180px] rounded-b-2xl border-2 border-secondary/50" />

            {/* Selo institucional */}
            <div className="absolute -right-3 top-16 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-secondary text-center text-white shadow-xl shadow-secondary/20 sm:-right-8 sm:h-36 sm:w-36">
              <span className="font-heading text-3xl font-bold sm:text-4xl">
                Z
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] sm:text-[9px]">
                Zion School
              </span>
              <span className="mt-1 text-[8px] uppercase tracking-wider text-accent-light">
                Educação e propósito
              </span>
            </div>

            {/* Faixa inferior */}
            <div className="absolute bottom-6 left-5 right-5 rounded-xl border border-white/20 bg-primary/90 p-5 text-white backdrop-blur-sm sm:left-8 sm:right-8">
              <p className="font-heading text-lg italic leading-relaxed sm:text-xl">
                &quot;O futuro começa com princípios eternos.&quot;
              </p>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="pt-4 lg:pt-0">
            {/* Identificação */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-secondary" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                Conheça a Zion School
              </span>
            </div>

            {/* Título */}
            <h2 className="max-w-2xl font-heading text-3xl font-bold leading-[1.3] text-primary sm:text-4xl lg:text-[46px]">
              Mais do que ensinar,
              <span className="block text-secondary">
                formar para a vida.
              </span>
            </h2>

            {/* Texto */}
            <div className="mt-7 space-y-5 text-sm leading-8 text-text-secondary sm:text-base">
              <p>
                Acreditamos que a educação vai muito além da transmissão de
                conteúdos. Educar é preparar pessoas para compreender o mundo,
                desenvolver suas capacidades e viver com propósito.
              </p>

              <p>
                Na Zion School, a excelência acadêmica caminha ao lado dos
                princípios cristãos. Buscamos construir um ambiente de
                aprendizado no qual conhecimento, caráter e valores sejam
                parte de uma mesma jornada.
              </p>

              <p>
                Valorizamos também a parceria entre escola e família,
                reconhecendo a importância dessa união na formação de cada
                criança e jovem.
              </p>
            </div>

            {/* Destaques */}
            <div className="mt-9 space-y-5">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3 className="font-heading text-base font-bold text-primary">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Link */}
            <div className="mt-10">
              <Link
                href="/sobre"
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white shadow-md shadow-secondary/15 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-dark hover:shadow-lg"
              >
                Conheça nossa história

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
