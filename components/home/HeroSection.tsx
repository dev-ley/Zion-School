
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-primary lg:min-h-[760px]">
      {/* Imagem de fundo */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2400&q=85')",
        }}
      />

      {/* Camadas de identidade visual */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#022719]/95 via-[#033C24]/85 to-[#033C24]/35" />

      {/* Presença do vermelho na composição */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-transparent via-transparent to-secondary/30" />

      <div className="absolute -right-40 top-0 -z-10 h-[650px] w-[650px] rounded-full border-[90px] border-secondary/15" />

      <div className="absolute -right-20 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full border border-accent/20" />

      {/* Conteúdo */}
      <div className="container-custom relative z-10 py-24 lg:py-32">
        <div className="max-w-4xl">
          {/* Identificação */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-[3px] w-12 bg-secondary" />

            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/90 sm:text-sm">
              Educação cristã · Excelência · Propósito
            </span>
          </div>

          {/* Título */}
          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-[1.2] text-white sm:text-5xl md:text-6xl lg:text-[72px]">
            Educação Cristã que{" "}
            <span className="relative inline-block text-accent-light">
              Forma para a Vida.
              <span className="absolute -bottom-2 left-0 h-[3px] w-2/3 rounded-full bg-secondary" />
            </span>
          </h1>

          {/* Descrição */}
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/85 sm:text-lg sm:leading-9">
            Excelência acadêmica e princípios eternos caminham juntos na
            formação de crianças e jovens preparados para viver com
            conhecimento, sabedoria e propósito.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/matriculas"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-secondary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary-light hover:text-white hover:shadow-xl hover:shadow-black/30"
            >
              Agendar uma visita
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/sobre"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/50 bg-white/5 px-8 py-4 text-sm font-semibold text-accent-light backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/15 hover:text-white"
            >
              <BookOpen size={18} />
              Conheça nossa escola
            </Link>
          </div>

          {/* Versículo */}
          <div className="mt-16 border-l-[3px] border-secondary pl-5 sm:mt-20">
            <p className="max-w-xl font-heading text-sm italic leading-7 text-white/90 sm:text-base">
              &quot;Antes, crescei na graça e no conhecimento de nosso Senhor e
              Salvador Jesus Cristo.&quot;
            </p>

            <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
              2 Pedro 3:18
            </span>
          </div>
        </div>
      </div>

      {/* Indicador de rolagem */}
      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-white/70 lg:flex">
        <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
          Explore a Zion
        </span>

        <div className="flex h-10 w-10 animate-bounce items-center justify-center rounded-full border border-white/30">
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}
