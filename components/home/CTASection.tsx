
import Link from "next/link";
import { ArrowUpRight, MessageCircle, CalendarDays } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-secondary py-24 sm:py-32">
      {/* Imagem de fundo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1472162314594-eca3c3d90c10?auto=format&fit=crop&w=1800&q=85')",
        }}
      />

      {/* Sobreposição */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-primary/80" />

      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border-[75px] border-white/[0.08]" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[500px] w-[500px] rounded-full border-[75px] border-white/[0.06]" />

      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-accent-light" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
              Faça parte da Zion
            </span>
            <span className="h-[2px] w-10 bg-accent-light" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-[1.2] text-white sm:text-5xl lg:text-6xl">
            O próximo capítulo da história do seu filho
            <span className="mt-2 block text-accent-light">
              começa aqui.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            Venha conhecer nossa escola, descobrir nossa proposta educacional
            e conversar com nossa equipe sobre o futuro da sua família.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/matriculas"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-secondary shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-accent-light sm:w-auto"
            >
              Quero conhecer a Zion
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contato"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/40 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle size={18} />
              Fale com nossa equipe
            </Link>
          </div>

          {/* Informação complementar */}
          <div className="mt-14 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-3 backdrop-blur-sm">
            <CalendarDays size={17} className="text-accent-light" />
            <span className="text-xs font-medium text-white/90 sm:text-sm">
              Entre em contato e saiba mais sobre o processo de matrículas.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
