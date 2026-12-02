
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Compass,
  CheckCircle2,
} from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    number: "01",
    title: "Conhecimento",
    description:
      "Valorizamos o aprendizado, a curiosidade e o desenvolvimento intelectual, incentivando os alunos a compreender o mundo com profundidade.",
  },
  {
    icon: Heart,
    number: "02",
    title: "Caráter",
    description:
      "Acreditamos que a educação também envolve cultivar valores, responsabilidade, respeito e uma conduta fundamentada em princípios cristãos.",
  },
  {
    icon: Compass,
    number: "03",
    title: "Propósito",
    description:
      "Preparamos nossos alunos para utilizar seus conhecimentos e talentos com sabedoria, responsabilidade e compromisso com o próximo.",
  },
];

export default function PedagogySection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="container-custom">
        {/* Introdução */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Imagem */}
          <div className="relative">
            <div
              role="img"
              aria-label="Ambiente escolar com estudantes aprendendo"
              className="relative min-h-[420px] overflow-hidden rounded-2xl bg-cover bg-center sm:min-h-[540px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent" />
            </div>

            {/* Moldura decorativa */}
            <div className="pointer-events-none absolute -bottom-5 -right-5 -z-0 h-40 w-40 rounded-br-[3rem] border-b-8 border-r-8 border-secondary sm:-bottom-7 sm:-right-7" />

            {/* Selo */}
            <div className="absolute -bottom-7 left-5 z-10 max-w-[260px] rounded-xl bg-secondary p-6 text-white shadow-xl sm:left-8">
              <p className="font-heading text-2xl font-bold">
                Educação com propósito
              </p>
              <p className="mt-2 text-xs leading-6 text-white/80">
                Conhecimento e valores caminhando juntos.
              </p>
            </div>
          </div>

          {/* Texto */}
          <div className="pt-8 lg:pt-0">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-secondary" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                Nossa proposta pedagógica
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-[1.25] text-primary sm:text-4xl lg:text-[46px]">
              Ensinar com excelência.
              <span className="mt-2 block text-secondary">
                Educar com propósito.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-text-secondary">
              Acreditamos que a educação vai muito além da transmissão de
              conteúdos. Ela participa da formação de pessoas, do
              desenvolvimento de talentos e da construção de uma visão de
              mundo fundamentada em valores.
            </p>

            <p className="mt-5 text-base leading-8 text-text-secondary">
              Por isso, nossa proposta une a busca pela excelência acadêmica
              aos princípios da fé cristã, valorizando cada aluno em sua
              jornada de aprendizagem e desenvolvimento.
            </p>

            {/* Destaques */}
            <div className="mt-8 space-y-4">
              {[
                "Excelência no processo de aprendizagem",
                "Formação orientada por princípios cristãos",
                "Desenvolvimento integral do aluno",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-secondary"
                  />
                  <span className="text-sm font-medium text-text">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/proposta-pedagogica"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-secondary"
            >
              Conheça nossa proposta
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-32">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
              Os pilares da nossa formação
            </span>

            <h3 className="mt-4 font-heading text-3xl font-bold text-primary sm:text-4xl">
              Uma educação que transforma
            </h3>

            <p className="mt-5 text-sm leading-7 text-text-secondary sm:text-base">
              Cada etapa da jornada educacional deve contribuir para formar
              pessoas preparadas para aprender, conviver e servir.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isRed = index === 1;

              return (
                <article
                  key={pillar.number}
                  className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold tracking-widest text-secondary/60">
                      {pillar.number}
                    </span>

                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${
                        isRed ? "bg-secondary" : "bg-primary"
                      }`}
                    >
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h4 className="mt-8 font-heading text-2xl font-bold text-primary">
                    {pillar.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {pillar.description}
                  </p>

                  <div
                    className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${
                      isRed ? "bg-secondary" : "bg-accent"
                    }`}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
