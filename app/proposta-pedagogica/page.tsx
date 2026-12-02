
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Heart,
  Lightbulb,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Proposta Pedagógica",
  description:
    "Conheça a proposta pedagógica da Zion School: excelência acadêmica, princípios cristãos e formação integral para a vida.",
};

const foundations = [
  {
    number: "01",
    icon: BookOpen,
    title: "Excelência acadêmica",
    description:
      "Valorizamos o conhecimento e o desenvolvimento intelectual, incentivando nossos alunos a aprender, questionar, investigar e construir uma compreensão sólida do mundo.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Princípios cristãos",
    description:
      "A fé cristã orienta nossa compreensão da educação, promovendo valores como amor ao próximo, respeito, integridade, responsabilidade e serviço.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Formação de caráter",
    description:
      "Acreditamos que educar também significa cultivar virtudes, desenvolver responsabilidade e preparar pessoas para fazer escolhas conscientes.",
  },
  {
    number: "04",
    icon: Brain,
    title: "Pensamento e criatividade",
    description:
      "Incentivamos a curiosidade, a reflexão e a capacidade de resolver problemas, reconhecendo a importância de uma aprendizagem significativa.",
  },
  {
    number: "05",
    icon: Lightbulb,
    title: "Desenvolvimento integral",
    description:
      "Consideramos as diferentes dimensões do desenvolvimento humano, valorizando o crescimento intelectual, emocional, social e espiritual.",
  },
  {
    number: "06",
    icon: Users,
    title: "Parceria com as famílias",
    description:
      "Entendemos que a educação é uma responsabilidade compartilhada. A proximidade entre escola e família fortalece a jornada de desenvolvimento dos alunos.",
  },
];

export default function PropostaPedagogicaPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-primary py-24 sm:min-h-[580px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/55" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
              <span className="h-px w-8 bg-secondary-light" />
              Nossa proposta pedagógica
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Ensinar com excelência.
              <span className="block text-accent-light">
                Educar com propósito.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Acreditamos em uma educação que une conhecimento, princípios
              cristãos e formação de caráter, preparando cada aluno para
              os desafios da vida.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contato"
                className="inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-secondary-light"
              >
                Conheça a Zion
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-3 rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-accent-light hover:text-accent-light"
              >
                Sobre nossa escola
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
              Educação com propósito
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Uma visão de educação que vai além da sala de aula.
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              Na Zion School, compreendemos a educação como parte
              fundamental da formação humana. O conhecimento acadêmico
              é essencial, mas acreditamos que ele deve caminhar junto
              com valores, responsabilidade e propósito.
            </p>

            <p className="mt-4 text-base leading-8 text-text-secondary">
              Nossa perspectiva cristã reconhece que cada aluno possui
              dignidade e potencial, e que a escola tem um papel importante
              na construção de uma jornada de aprendizado significativa.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-secondary" />
          </div>

          <div className="relative">
            <div
              role="img"
              aria-label="Aluno estudando em ambiente escolar"
              className="h-[420px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div className="absolute -bottom-6 -left-6 hidden max-w-[270px] bg-primary p-7 text-white shadow-xl sm:block">
              <p className="font-heading text-2xl font-bold text-accent-light">
                Conhecimento e caráter.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Dois elementos essenciais de uma formação com propósito.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FUNDAMENTOS */}
      <section className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Nossos fundamentos
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Os princípios que orientam nossa educação.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Nossa proposta educacional está fundamentada em pilares
              que se complementam e contribuem para uma formação
              consistente e significativa.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {foundations.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group border-t-4 border-secondary bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-accent-light transition-colors group-hover:bg-secondary group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <span className="font-heading text-2xl font-bold text-primary/15">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-heading text-xl font-bold text-primary">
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

      {/* VISÃO CRISTÃ */}
      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
              Nossa visão de mundo
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Uma educação orientada por princípios eternos.
            </h2>

            <p className="mt-6 leading-8 text-white/75">
              A cosmovisão cristã faz parte da maneira como compreendemos
              o ser humano, o conhecimento e nossa responsabilidade
              diante do mundo.
            </p>

            <p className="mt-4 leading-8 text-white/75">
              Por isso, buscamos cultivar um ambiente no qual o aprendizado
              esteja associado à verdade, à integridade, ao respeito e
              ao compromisso com o próximo.
            </p>

            <Link
              href="/sobre"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-accent-light transition-colors hover:text-white"
            >
              Conheça nossa identidade
              <ArrowRight size={18} />
            </Link>
          </div>

          <div
            role="img"
            aria-label="Ambiente de aprendizagem com alunos"
            className="h-[380px] rounded-sm bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85')",
            }}
          />
        </div>
      </section>

      {/* FAMÍLIA */}
      <section className="section-padding">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div
            role="img"
            aria-label="Família acompanhando a educação de uma criança"
            className="h-[400px] rounded-sm bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Escola e família
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Uma jornada construída em parceria.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Acreditamos que a família desempenha um papel essencial
              na formação de crianças e adolescentes. A escola, por sua vez,
              contribui com conhecimento, orientação e um ambiente
              favorável ao desenvolvimento.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Quando escola e família caminham juntas, criam condições
              para uma experiência educacional mais consistente,
              acolhedora e significativa.
            </p>

            <Link
              href="/contato"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-secondary-light"
            >
              Fale com nossa equipe
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden bg-secondary py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
            Zion School
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Educar é preparar para a vida.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
            Conheça nossa escola e descubra uma educação que une
            conhecimento, valores e propósito.
          </p>

          <Link
            href="/matriculas"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-white px-8 py-4 text-sm font-semibold text-primary transition-colors hover:bg-background"
          >
            Conheça o processo de matrícula
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
