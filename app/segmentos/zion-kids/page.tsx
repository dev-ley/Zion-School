
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Lightbulb,
  Palette,
  Puzzle,
  Sprout,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Zion Kids",
  description:
    "Conheça a Zion Kids: uma proposta de educação infantil que valoriza o desenvolvimento, a descoberta e a formação de cada criança.",
};

const experiences = [
  {
    icon: BookOpen,
    title: "Descoberta e conhecimento",
    description:
      "Incentivamos a curiosidade e o interesse pelo aprendizado, valorizando cada nova descoberta.",
  },
  {
    icon: Palette,
    title: "Criatividade e expressão",
    description:
      "A criatividade é uma importante forma de expressão e descoberta durante a infância.",
  },
  {
    icon: Puzzle,
    title: "Aprender explorando",
    description:
      "Experiências e atividades que estimulam a observação, a imaginação e a resolução de desafios.",
  },
  {
    icon: Users,
    title: "Convivência e amizade",
    description:
      "Valorizamos o respeito, a cooperação e a construção de relacionamentos saudáveis.",
  },
];

export default function ZionKidsPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-primary py-24 sm:min-h-[620px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/35" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">
              <span className="h-px w-8 bg-secondary-light" />
             Zion Kids - Educação Infantil
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Cada descoberta é
              <span className="block text-accent-light">
                o começo de algo grandioso.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              A infância é uma etapa preciosa da vida. É tempo de descobrir,
              desenvolver habilidades, construir vínculos e dar os primeiros
              passos em uma jornada de aprendizado.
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
              O começo de uma grande jornada
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Aprender, descobrir e crescer com propósito.
            </h2>

            <p className="mt-6 text-base leading-8 text-text-secondary">
              Os primeiros anos da vida são marcados por descobertas
              importantes. Cada experiência contribui para a construção
              de habilidades, conhecimentos e relacionamentos.
            </p>

            <p className="mt-4 text-base leading-8 text-text-secondary">
              Na Zion Kids, nossa proposta é valorizar essa etapa tão
              especial, reconhecendo a individualidade de cada criança
              e a importância de uma formação fundamentada em princípios
              e valores.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-secondary" />
          </div>

          <div className="relative">
            <div
              role="img"
              aria-label="Crianças aprendendo em ambiente escolar"
              className="h-[420px] rounded-sm bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85')",
              }}
            />

            <div className="absolute -bottom-6 -left-6 hidden max-w-[260px] bg-secondary p-7 text-white shadow-xl sm:block">
              <Heart size={28} className="mb-4" />
              <p className="font-heading text-2xl font-bold">
                Cuidado em cada etapa.
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Cada criança merece ser acolhida e valorizada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIAS */}
      <section className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Uma infância de descobertas
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Experiências que contribuem para o desenvolvimento.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Acreditamos que a aprendizagem na infância envolve
              conhecimento, criatividade, convivência e experiências
              que despertam o interesse pelo mundo.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {experiences.map((item, index) => {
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

      {/* VALORES */}
      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="container-custom relative z-10 grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
              Educação e valores
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Pequenos passos, princípios que acompanham toda a vida.
            </h2>

            <p className="mt-6 leading-8 text-white/75">
              Acreditamos que os valores aprendidos e cultivados durante
              a infância contribuem para a formação de pessoas conscientes,
              responsáveis e comprometidas com o próximo.
            </p>

            <p className="mt-4 leading-8 text-white/75">
              Por isso, buscamos construir um ambiente educativo
              fundamentado no respeito, no cuidado, na verdade e no amor.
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
            aria-label="Crianças participando de atividade educativa"
            className="h-[380px] rounded-sm bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1472162314594-eca3c3d90c0a?auto=format&fit=crop&w=1200&q=85')",
            }}
          />
        </div>
      </section>

      {/* DESENVOLVIMENTO */}
      <section className="section-padding">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div
            role="img"
            aria-label="Crianças brincando e aprendendo juntas"
            className="h-[400px] rounded-sm bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              Crescimento e desenvolvimento
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Respeitar a infância é valorizar o futuro.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Cada criança possui seu próprio ritmo, suas características
              e suas formas de explorar o mundo. Reconhecer essa
              individualidade é parte importante de uma educação
              acolhedora e responsável.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Nosso compromisso é contribuir para que cada etapa seja
              vivida com cuidado, incentivo e oportunidades de aprendizado.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-soft text-secondary">
                <Sprout size={24} />
              </div>

              <p className="font-heading text-lg font-bold text-primary">
                Aprender hoje. Florescer amanhã.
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
            Zion Kids
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Toda grande jornada começa com pequenos passos.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
            Venha conhecer a Zion Kids e descobrir nossa proposta
            de educação para a infância.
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
