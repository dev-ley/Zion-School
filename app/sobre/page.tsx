
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Heart, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a Zion School, uma escola comprometida com a excelência acadêmica, os princípios cristãos e a formação integral de seus alunos.",
};

const values = [
  {
    icon: BookOpen,
    title: "Excelência",
    description:
      "Valorizamos o conhecimento, o aprendizado contínuo e o desenvolvimento acadêmico.",
  },
  {
    icon: Heart,
    title: "Princípios cristãos",
    description:
      "Acreditamos que a formação deve ser fundamentada em valores eternos e no amor ao próximo.",
  },
  {
    icon: Sprout,
    title: "Formação integral",
    description:
      "Enxergamos cada aluno em sua individualidade, incentivando seu crescimento intelectual e humano.",
  },
];

export default function SobrePage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-primary py-24 sm:min-h-[580px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/55" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
              <span className="h-px w-8 bg-secondary-light" />
              Conheça a Zion School
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Educação com propósito.
              <span className="block text-accent-light">
                Formação para a vida.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Acreditamos que educar vai além de transmitir conhecimento.
              É participar da formação de pessoas preparadas para viver
              com sabedoria, responsabilidade e princípios.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contato"
                className="inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-secondary-light"
              >
                Conheça nossa escola
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/proposta-pedagogica"
                className="inline-flex items-center gap-3 rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-accent-light hover:text-accent-light"
              >
                Nossa proposta pedagógica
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
              Quem somos
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Mais do que uma escola, um compromisso com o futuro.
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              A Zion School tem como propósito unir excelência acadêmica
              e princípios cristãos em uma educação que reconhece a
              importância de cada etapa do desenvolvimento humano.
            </p>

            <p className="mt-4 text-base leading-8 text-text-secondary">
              Acreditamos que o conhecimento, quando acompanhado de
              caráter e propósito, contribui para a formação de pessoas
              capazes de transformar positivamente a sociedade.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-secondary" />
          </div>

          <div className="relative">
            <div
              role="img"
              aria-label="Alunos em ambiente escolar"
              className="h-[420px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div className="absolute -bottom-6 -left-6 hidden max-w-[260px] bg-secondary p-7 text-white shadow-xl sm:block">
              <p className="font-heading text-2xl font-bold">
                Princípios eternos.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Uma educação que olha para o presente e prepara para o futuro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Nossa essência
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold text-primary sm:text-4xl">
              Aquilo em que acreditamos orienta tudo o que fazemos.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Nossa identidade é construída sobre princípios que dão
              sentido à educação e orientam nossa visão de formação.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group border-t-4 border-secondary bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-accent-light transition-colors group-hover:bg-secondary group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-secondary">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 font-heading text-xl font-bold text-primary">
                    {value.title}
                  </h3>

                  <p className="mt-4 leading-7 text-text-secondary">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="relative overflow-hidden bg-primary py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
            Zion School
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            O futuro começa com princípios eternos.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/75">
            Conheça nossa proposta educacional e descubra como podemos
            fazer parte da jornada de formação do seu filho.
          </p>

          <Link
            href="/contato"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-secondary px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-secondary-light"
          >
            Entre em contato
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
