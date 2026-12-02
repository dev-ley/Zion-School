
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  ShieldCheck,
  HandHeart,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Amor ao próximo",
    description: "Cultivar o cuidado, a empatia e o respeito pelas pessoas.",
  },
  {
    icon: ShieldCheck,
    title: "Integridade",
    description: "Agir com honestidade, responsabilidade e coerência.",
  },
  {
    icon: BookOpen,
    title: "Verdade",
    description: "Valorizar o conhecimento e buscar sabedoria em cada escolha.",
  },
  {
    icon: HandHeart,
    title: "Serviço",
    description: "Reconhecer talentos como oportunidades de contribuir com o próximo.",
  },
];

export default function PrinciplesSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-white sm:py-32">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full border-[90px] border-white/[0.035]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full border-[70px] border-secondary/15" />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Conteúdo */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-secondary-light" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent-light">
                Nossa identidade
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-[1.25] sm:text-4xl lg:text-[48px]">
              O futuro começa com
              <span className="mt-2 block text-accent-light">
                princípios eternos.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-white/75">
              Nossa identidade cristã não é apenas parte daquilo que somos:
              ela orienta a maneira como compreendemos a educação, o
              conhecimento e a formação humana.
            </p>

            <p className="mt-5 text-base leading-8 text-white/75">
              Acreditamos que cada aluno deve ser incentivado a desenvolver
              seus talentos, cultivar virtudes e compreender sua
              responsabilidade diante de Deus e do próximo.
            </p>

            {/* Referência bíblica */}
            <div className="mt-9 border-l-4 border-secondary pl-6">
              <p className="font-heading text-lg italic leading-8 text-white">
                &quot;Instrui o menino no caminho em que deve andar, e até quando
                envelhecer não se desviará dele.&quot;
              </p>
              <span className="mt-3 block text-xs font-bold uppercase tracking-widest text-accent-light">
                Provérbios 22:6
              </span>
            </div>

            <Link
              href="/proposta-pedagogica"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-secondary-light"
            >
              Conheça nossos princípios
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Imagem e selo */}
          <div className="relative">
            <div
              role="img"
              aria-label="Estudantes aprendendo em ambiente escolar"
              className="relative min-h-[440px] overflow-hidden rounded-2xl bg-cover bg-center sm:min-h-[560px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-5 max-w-[270px] rounded-xl border border-white/10 bg-white p-6 text-primary shadow-2xl sm:-left-10">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Nossa essência
              </span>
              <p className="mt-3 font-heading text-xl font-bold leading-snug">
                Formar pessoas. Inspirar gerações.
              </p>
            </div>

            <div className="absolute -right-4 -top-5 flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-white shadow-xl sm:-right-7 sm:-top-7">
              <span className="text-center font-heading text-xs font-bold leading-5">
                FÉ
                <br />
                E
                <br />
                PROPÓSITO
              </span>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div className="mt-32 border-t border-white/15 pt-16">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent-light">
              Valores que cultivamos
            </span>

            <h3 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
              Princípios que orientam nossa caminhada
            </h3>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group border-t border-white/20 pt-7 transition-colors duration-300 hover:border-secondary"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      index % 2 === 0
                        ? "bg-white/10 text-accent-light"
                        : "bg-secondary/20 text-secondary-light"
                    }`}
                  >
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <h4 className="mt-6 font-heading text-xl font-bold text-white">
                    {value.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
