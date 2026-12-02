
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  Compass,
  FlaskConical,
  Globe,
  Heart,
  Lightbulb,
  MessageCircle,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ensino Fundamental II",
  description:
    "Conheça o Ensino Fundamental II da Zion School, uma etapa de aprofundamento do conhecimento, desenvolvimento do pensamento e formação de valores.",
};

const foundations = [
  {
    icon: BookOpen,
    title: "Conhecimento e aprofundamento",
    description:
      "A ampliação dos conhecimentos e o contato com diferentes áreas contribuem para uma aprendizagem cada vez mais consistente.",
  },
  {
    icon: Brain,
    title: "Pensamento crítico",
    description:
      "Incentivamos a reflexão, a investigação e a construção de opiniões fundamentadas, valorizando a capacidade de pensar e questionar.",
  },
  {
    icon: FlaskConical,
    title: "Ciência e descoberta",
    description:
      "A curiosidade e a investigação são caminhos importantes para compreender fenômenos, explorar ideias e solucionar desafios.",
  },
  {
    icon: Heart,
    title: "Caráter e valores",
    description:
      "O respeito, a responsabilidade, a integridade e o amor ao próximo fazem parte de uma formação com propósito.",
  },
];

const experiences = [
  {
    icon: Globe,
    title: "Visão de mundo",
    description:
      "A ampliação de perspectivas e a compreensão de diferentes realidades e contextos.",
  },
  {
    icon: MessageCircle,
    title: "Comunicação e expressão",
    description:
      "O desenvolvimento da capacidade de expressar ideias, argumentar e dialogar com clareza.",
  },
  {
    icon: Compass,
    title: "Autonomia e iniciativa",
    description:
      "O incentivo à organização, à responsabilidade e à participação consciente na própria aprendizagem.",
  },
  {
    icon: Users,
    title: "Relacionamento e colaboração",
    description:
      "A importância do respeito, da cooperação e da construção de relacionamentos saudáveis.",
  },
];

export default function Fundamental2Page() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-primary py-24 sm:min-h-[620px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
              <span className="h-px w-8 bg-secondary-light" />
              Ensino Fundamental II
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Descobrir, questionar e
              <span className="block text-accent-light">
                construir novos conhecimentos.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Uma etapa de aprofundamento, desenvolvimento do pensamento
              e formação, na qual cada novo conhecimento contribui para
              ampliar horizontes e preparar os estudantes para os desafios
              da vida.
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
              Uma etapa de amadurecimento
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Uma jornada de descobertas, amadurecimento e conhecimento.
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              O Ensino Fundamental II representa uma fase de importantes
              transformações. Novas perguntas surgem, os horizontes se
              ampliam e o conhecimento passa a ser explorado de maneira
              cada vez mais aprofundada.
            </p>

            <p className="mt-4 text-base leading-8 text-text-secondary">
              Na Zion School, valorizamos uma educação que une
              conhecimento acadêmico, desenvolvimento pessoal e
              princípios cristãos, reconhecendo a importância de
              preparar cada estudante para as próximas etapas da vida.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-secondary" />
          </div>

          <div className="relative">
            <div
              role="img"
              aria-label="Alunos aprendendo em ambiente escolar"
              className="h-[420px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div className="absolute -bottom-6 -left-6 hidden max-w-[270px] bg-secondary p-7 text-white shadow-xl sm:block">
              <BookOpen size={28} className="mb-4" />
              <p className="font-heading text-2xl font-bold">
                Conhecimento que transforma.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Cada aprendizado abre caminhos para novas possibilidades.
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
              Conhecimento, reflexão e formação.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Acreditamos que uma educação consistente precisa
              considerar tanto o desenvolvimento intelectual
              quanto a formação de valores e responsabilidades.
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
              aria-label="Estudantes participando de atividades em ambiente escolar"
              className="h-[440px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
                Aprendizado em diferentes dimensões
              </span>

              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
                Desenvolver habilidades para os desafios da vida.
              </h2>

              <p className="mt-6 leading-8 text-text-secondary">
                O processo de aprendizagem envolve diferentes
                experiências e habilidades. Valorizar essas dimensões
                contribui para uma formação mais ampla e significativa.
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
              Formar para o conhecimento. Preparar para a vida.
            </h2>

            <p className="mt-6 leading-8 text-white/75">
              Nossa perspectiva cristã compreende que a educação
              também participa da formação do caráter. Por isso,
              valorizamos princípios como verdade, integridade,
              respeito e responsabilidade.
            </p>

            <p className="mt-4 leading-8 text-white/75">
              Queremos que o conhecimento esteja associado à sabedoria
              e que cada aluno seja incentivado a compreender sua
              responsabilidade diante de Deus e do próximo.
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
            aria-label="Estudantes aprendendo em ambiente escolar"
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
            aria-label="Estudantes trabalhando juntos em atividade escolar"
            className="h-[400px] rounded-sm bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Crescimento e desenvolvimento
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Novos desafios. Novas possibilidades.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              O Ensino Fundamental II é uma etapa de ampliação de
              conhecimentos, amadurecimento e construção de novas
              perspectivas. Cada experiência pode contribuir para
              o desenvolvimento de habilidades importantes para o futuro.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Nosso compromisso é valorizar essa jornada, incentivando
              uma formação que integre conhecimento, responsabilidade,
              caráter e propósito.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-soft text-secondary">
                <Lightbulb size={24} />
              </div>

              <p className="font-heading text-lg font-bold text-primary">
                Aprender, amadurecer e construir o futuro.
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
            Ensino Fundamental II
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Cada conhecimento construído abre um novo caminho.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
            Venha conhecer a proposta educacional da Zion School
            e descobrir nossa visão de formação.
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
