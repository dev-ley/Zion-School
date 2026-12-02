
import {
  BookOpen,
  HeartHandshake,
  Users,
  Sprout,
  ArrowUpRight,
} from "lucide-react";

const differentials = [
  {
    number: "01",
    icon: BookOpen,
    title: "Excelência acadêmica",
    description:
      "Valorizamos o conhecimento, o pensamento crítico e uma aprendizagem consistente, preparando os alunos para os desafios de cada etapa.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Princípios cristãos",
    description:
      "A fé cristã orienta nossa visão de educação, incentivando valores como amor, respeito, responsabilidade e integridade.",
  },
  {
    number: "03",
    icon: Users,
    title: "Parceria com as famílias",
    description:
      "Acreditamos que a formação dos alunos se fortalece quando escola e família caminham juntas, com diálogo e confiança.",
  },
  {
    number: "04",
    icon: Sprout,
    title: "Formação integral",
    description:
      "Buscamos contribuir para o desenvolvimento intelectual, social, emocional e espiritual de cada aluno.",
  },
];

export default function DifferentialsSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 sm:py-28">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border-[80px] border-white/[0.035]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full border-[65px] border-secondary/15" />

      <div className="container-custom relative z-10">
        {/* Cabeçalho */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-accent" />

            <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent-light">
              O que nos move
            </span>

            <span className="h-[2px] w-10 bg-accent" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-[1.3] text-white sm:text-4xl lg:text-[48px]">
            Educação com valores.
            <span className="block text-accent-light">
              Formação com propósito.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
            Nossa proposta educacional é construída sobre princípios que
            valorizam o conhecimento, fortalecem o caráter e contribuem para
            a formação de pessoas preparadas para a vida.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item, index) => {
            const Icon = item.icon;
            const isRed = index % 2 !== 0;

            return (
              <article
                key={item.number}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-background p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20"
              >
                {/* Número */}
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-widest text-secondary/60">
                    {item.number}
                  </span>

                  <span
                    className={`h-1 w-10 rounded-full ${
                      isRed ? "bg-secondary" : "bg-accent"
                    }`}
                  />
                </div>

                {/* Ícone */}
                <div
                  className={`mt-9 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                    isRed
                      ? "bg-secondary shadow-secondary/20"
                      : "bg-primary shadow-primary/20"
                  }`}
                >
                  <Icon size={26} strokeWidth={1.7} />
                </div>

                {/* Conteúdo */}
                <div className="mt-7">
                  <h3 className="font-heading text-xl font-bold leading-snug text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {item.description}
                  </p>
                </div>

                {/* Detalhe inferior */}
                <div className="mt-auto flex items-center justify-end pt-7">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1 ${
                      isRed
                        ? "bg-secondary/10 text-secondary"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                {/* Linha decorativa */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${
                    isRed ? "bg-secondary" : "bg-accent"
                  }`}
                />
              </article>
            );
          })}
        </div>

        {/* Frase final */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <span className="h-px w-10 bg-white/25" />

          <p className="font-heading text-sm italic text-white/80 sm:text-base">
            &quot;O futuro começa com princípios eternos.&quot;
          </p>

          <span className="h-px w-10 bg-white/25" />
        </div>
      </div>
    </section>
  );
}
