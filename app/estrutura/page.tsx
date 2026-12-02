
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Lightbulb,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Nossa Estrutura",
  description:
    "Conheça os ambientes da Zion School, preparados para acolher, ensinar e contribuir para a formação dos alunos.",
};

const environments = [
  {
    number: "01",
    title: "Salas de aula",
    description:
      "Ambientes pensados para favorecer a concentração, a participação e a construção do conhecimento.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-2",
  },
  {
    number: "02",
    title: "Espaços de convivência",
    description:
      "Locais para compartilhar experiências, construir amizades e desenvolver relacionamentos.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    number: "03",
    title: "Ambientes de leitura",
    description:
      "Espaços que incentivam a curiosidade, a imaginação e o prazer pela descoberta.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    number: "04",
    title: "Aprendizado e descobertas",
    description:
      "Ambientes que estimulam novas ideias, experiências e possibilidades de aprendizagem.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-2",
  },
];

const values = [
  {
    icon: Heart,
    title: "Acolhimento",
    description:
      "Um ambiente onde cada aluno é valorizado e respeitado em sua individualidade.",
  },
  {
    icon: BookOpen,
    title: "Aprendizado",
    description:
      "Espaços que favorecem o conhecimento, a criatividade e o desenvolvimento.",
  },
  {
    icon: Users,
    title: "Convivência",
    description:
      "Oportunidades para construir amizades, compartilhar experiências e crescer juntos.",
  },
  {
    icon: Lightbulb,
    title: "Descobertas",
    description:
      "Um ambiente que desperta a curiosidade e incentiva novas possibilidades.",
  },
];

export default function EstruturaPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center sm:min-h-[620px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary/40" />

        <div className="container-custom w-full py-24">
          <div className="max-w-3xl">
            <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
              Nossa estrutura
            </span>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Um ambiente preparado para{" "}
              <span className="text-accent-light">
                grandes conquistas.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Cada espaço faz parte de uma experiência de formação.
              Conheça os ambientes que compõem o universo Zion e fazem
              parte da jornada de aprendizagem.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-bold text-white transition hover:bg-secondary-light"
              >
                Agende uma visita
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/matriculas"
                className="inline-flex items-center justify-center rounded-md border border-white/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-primary"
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
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Mais do que espaços físicos
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Um lugar para aprender, crescer e construir histórias.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Acreditamos que o ambiente escolar faz parte do processo
              de formação. Por isso, cada espaço deve contribuir para
              uma experiência marcada pelo aprendizado, pelo respeito
              e pela convivência.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Mais do que apresentar uma estrutura, queremos mostrar
              um ambiente onde conhecimento, princípios e
              relacionamentos caminham juntos.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                <BookOpen size={25} />
              </div>

              <div>
                <h3 className="font-bold text-primary">
                  Educação com propósito
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Cada detalhe importa na formação para a vida.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="h-[420px] rounded-sm bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=85')",
              }}
              role="img"
              aria-label="Ambiente de biblioteca escolar"
            />

            <div className="absolute -bottom-7 -left-5 hidden max-w-[260px] bg-secondary p-7 text-white shadow-xl sm:block">
              <span className="text-3xl font-bold text-accent-light">
                ZION
              </span>
              <p className="mt-2 text-sm leading-6 text-white/90">
                O futuro começa com princípios eternos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Conheça nossos ambientes
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Espaços que fazem parte de grandes histórias.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Cada ambiente representa uma oportunidade de aprender,
              compartilhar e desenvolver novas habilidades.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {environments.map((environment) => (
              <article
                key={environment.number}
                className={`group overflow-hidden bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${environment.className}`}
              >
                <div
                  className="relative h-[280px] overflow-hidden bg-cover bg-center transition duration-700 group-hover:scale-[1.02] sm:h-[340px]"
                  style={{
                    backgroundImage: `url('${environment.image}')`,
                  }}
                  role="img"
                  aria-label={environment.title}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />

                  <span className="absolute bottom-5 left-6 text-4xl font-bold text-white/70">
                    {environment.number}
                  </span>
                </div>

                <div className="border-t-4 border-secondary p-7 sm:p-9">
                  <h3 className="text-xl font-bold text-primary sm:text-2xl">
                    {environment.title}
                  </h3>

                  <p className="mt-3 max-w-xl leading-7 text-text-secondary">
                    {environment.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Nossa essência
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              O ambiente também educa.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Uma experiência escolar significativa envolve muito
              mais do que conteúdos. Ela também acontece nas relações,
              nas descobertas e nos valores vividos diariamente.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="border-t-4 border-secondary bg-surface-soft p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-primary">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-secondary py-24">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="container-custom text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
            Venha conhecer a Zion
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Conheça de perto o ambiente onde grandes histórias começam.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/85">
            Será um prazer apresentar nossa proposta e conversar
            sobre a jornada de formação do seu filho.
          </p>

          <Link
            href="/contato"
            className="mt-10 inline-flex items-center justify-center gap-3 rounded-md bg-white px-8 py-4 text-sm font-bold text-secondary transition hover:bg-accent-light hover:text-primary"
          >
            Agende uma visita
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
