
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Compass,
  GraduationCap,
  Heart,
  Lightbulb,
  MessageCircle,
  Target,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ensino Médio",
  description:
    "Conheça o Ensino Médio da Zion School, uma etapa de aprofundamento acadêmico, desenvolvimento pessoal e preparação para o futuro.",
};

const foundations = [
  {
    icon: BookOpen,
    title: "Aprofundamento do conhecimento",
    description:
      "A ampliação dos conhecimentos e o desenvolvimento de uma compreensão mais aprofundada das diferentes áreas.",
  },
  {
    icon: Brain,
    title: "Pensamento crítico",
    description:
      "O incentivo à reflexão, à análise e à construção de argumentos fundamentados diante dos desafios do mundo.",
  },
  {
    icon: Target,
    title: "Planejamento e propósito",
    description:
      "O desenvolvimento da capacidade de estabelecer objetivos, fazer escolhas e construir caminhos para o futuro.",
  },
  {
    icon: Heart,
    title: "Caráter e responsabilidade",
    description:
      "A valorização da integridade, da responsabilidade, do respeito e dos princípios que orientam uma vida com propósito.",
  },
];

const experiences = [
  {
    icon: Lightbulb,
    title: "Autonomia e protagonismo",
    description:
      "O incentivo à iniciativa, à organização e à participação consciente na própria trajetória de aprendizagem.",
  },
  {
    icon: MessageCircle,
    title: "Comunicação e argumentação",
    description:
      "O desenvolvimento da capacidade de expressar ideias, dialogar e defender pontos de vista com responsabilidade.",
  },
  {
    icon: Compass,
    title: "Escolhas e futuro",
    description:
      "A reflexão sobre interesses, possibilidades e responsabilidades na construção dos próximos passos da vida.",
  },
  {
    icon: Users,
    title: "Convivência e colaboração",
    description:
      "A valorização do respeito às diferenças, do trabalho em equipe e da construção de relacionamentos saudáveis.",
  },
];

export default function EnsinoMedioPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-primary py-24 sm:min-h-[620px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
              <span className="h-px w-8 bg-secondary-light" />
              Ensino Médio
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Preparando para o futuro.
              <span className="block text-accent-light">
                Formando para a vida.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Uma etapa de aprofundamento do conhecimento, amadurecimento
              e desenvolvimento de habilidades para enfrentar novos
              desafios e construir caminhos com propósito.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contato"
                className="inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-secondary-light"
              >
                Agende uma visita
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/matriculas"
                className="inline-flex items-center gap-3 rounded-md border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-accent-light hover:text-accent-light"
              >
                Informações sobre matrículas
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-secondary sm:block" />
      </section>

      {/* INTRODUÇÃO */}
      <section className="section-padding">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Uma etapa de preparação
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Conhecimento, amadurecimento e novas possibilidades.
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              O Ensino Médio representa uma etapa importante na
              trajetória dos estudantes. É um período de aprofundamento
              dos conhecimentos, desenvolvimento de novas habilidades
              e reflexão sobre escolhas e responsabilidades.
            </p>

            <p className="mt-4 text-base leading-8 text-text-secondary">
              Na Zion School, valorizamos uma formação que une
              excelência acadêmica, desenvolvimento pessoal e
              princípios cristãos, preparando os estudantes para
              os desafios que encontrarão dentro e fora da escola.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-secondary" />
          </div>

          <div className="relative">
            <div
              role="img"
              aria-label="Estudantes em ambiente de aprendizagem"
              className="h-[420px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div className="absolute -bottom-6 -left-6 hidden max-w-[270px] bg-secondary p-7 text-white shadow-xl sm:block">
              <GraduationCap size={30} className="mb-4" />
              <p className="font-heading text-2xl font-bold">
                O futuro começa hoje.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Conhecimento e propósito para os próximos desafios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Nossa visão educacional
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Preparar para os desafios. Formar para a vida.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Acreditamos que a formação dos jovens deve ir além
              da aquisição de conhecimentos, contribuindo também
              para o desenvolvimento do pensamento, do caráter
              e da responsabilidade.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {foundations.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group border-t-4 border-secondary bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-accent-light transition-colors group-hover:bg-secondary group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="mt-7 block text-xs font-semibold tracking-widest text-secondary">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 font-heading text-xl font-bold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIAS */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div
              role="img"
              aria-label="Estudantes desenvolvendo atividades em grupo"
              className="h-[440px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
                Desenvolvimento e autonomia
              </span>

              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
                Construindo caminhos para o futuro.
              </h2>

              <p className="mt-6 leading-8 text-text-secondary">
                A formação no Ensino Médio envolve diferentes
                dimensões do desenvolvimento. É uma oportunidade
                para fortalecer habilidades, ampliar perspectivas
                e refletir sobre escolhas importantes.
              </p>

              <div className="mt-9 space-y-7">
                {experiences.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-soft text-secondary">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-heading text-lg font-bold text-primary">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMAÇÃO CRISTÃ */}
      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
              Conhecimento e princípios
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Sabedoria para fazer escolhas. Princípios para toda a vida.
            </h2>

            <p className="mt-6 leading-8 text-white/75">
              Nossa perspectiva cristã compreende que a educação
              também participa da formação do caráter. Por isso,
              valorizamos princípios como verdade, integridade,
              respeito e responsabilidade.
            </p>

            <p className="mt-4 leading-8 text-white/75">
              Queremos incentivar jovens que associem conhecimento
              à sabedoria e compreendam a importância de suas
              escolhas diante de Deus e do próximo.
            </p>

            <Link
              href="/proposta-pedagogica"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-accent-light transition-colors hover:text-white"
            >
              Conheça nossa proposta pedagógica
              <ArrowRight size={18} />
            </Link>
          </div>

          <div
            role="img"
            aria-label="Estudantes em ambiente de estudo"
            className="h-[380px] rounded-sm bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=85')",
            }}
          />
        </div>
      </section>

      {/* DESENVOLVIMENTO */}
      <section className="section-padding">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div
            role="img"
            aria-label="Jovens estudando e compartilhando conhecimentos"
            className="h-[400px] rounded-sm bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Crescimento e novos horizontes
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Mais preparados para o amanhã.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Cada etapa da vida apresenta novas oportunidades,
              responsabilidades e decisões. O Ensino Médio é
              parte importante dessa preparação, contribuindo
              para que os estudantes desenvolvam confiança,
              conhecimento e consciência de suas escolhas.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Nosso compromisso é valorizar essa jornada,
              incentivando uma formação que integre excelência,
              princípios e propósito.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-soft text-secondary">
                <GraduationCap size={24} />
              </div>

              <p className="font-heading text-lg font-bold text-primary">
                Conhecimento para o futuro. Valores para a vida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-secondary py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
            Ensino Médio
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            O futuro começa com conhecimento e propósito.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
            Venha conhecer a proposta educacional da Zion School
            e descobrir como podemos contribuir para a formação
            do seu filho.
          </p>

          <Link
            href="/contato"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-white px-8 py-4 text-sm font-semibold text-primary transition-colors hover:bg-background"
          >
            Agende uma visita
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
