
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Matrículas",
  description:
    "Conheça o processo de matrículas da Zion School e entre em contato com nossa equipe para saber mais.",
};

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Entre em contato",
    description:
      "Converse com nossa equipe e manifeste seu interesse em conhecer a Zion School.",
  },
  {
    number: "02",
    icon: Users,
    title: "Conheça a escola",
    description:
      "Agende uma visita, conheça nossa proposta educacional e tire suas dúvidas.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Receba as orientações",
    description:
      "Nossa equipe apresentará as informações e os procedimentos necessários para o ingresso.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Inicie essa jornada",
    description:
      "Com as orientações recebidas, dê os próximos passos para fazer parte da comunidade Zion.",
  },
];

const segments = [
  {
    title: "Zion Kids",
    description: "Uma jornada de descobertas, desenvolvimento e aprendizado.",
    href: "/segmentos/zion-kids",
  },
  {
    title: "Ensino Fundamental I",
    description: "Construindo conhecimentos e desenvolvendo habilidades.",
    href: "/segmentos/fundamental-1",
  },
  {
    title: "Ensino Fundamental II",
    description: "Ampliando conhecimentos, autonomia e pensamento crítico.",
    href: "/segmentos/fundamental-2",
  },
  {
    title: "Ensino Médio",
    description: "Aprofundando conhecimentos e preparando para novos desafios.",
    href: "/segmentos/ensino-medio",
  },
];

const faqs = [
  {
    question: "Como posso conhecer a escola?",
    answer:
      "Você pode entrar em contato com nossa equipe para solicitar informações e agendar uma visita à Zion School.",
  },
  {
    question: "Quais segmentos de ensino são oferecidos?",
    answer:
      "A apresentação institucional contempla Zion Kids, Ensino Fundamental I, Ensino Fundamental II e Ensino Médio. Entre em contato para confirmar a disponibilidade de vagas.",
  },
  {
    question: "Como funciona o processo de matrícula?",
    answer:
      "Nossa equipe orientará cada família sobre as etapas, os documentos necessários e as condições para o ingresso.",
  },
  {
    question: "Como posso saber sobre vagas e valores?",
    answer:
      "Entre em contato diretamente com a escola. Nossa equipe poderá fornecer informações atualizadas sobre disponibilidade de vagas e condições.",
  },
];

export default function MatriculasPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center sm:min-h-[620px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary/40" />

        <div className="container-custom w-full py-24">
          <div className="max-w-3xl">
            <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
              Faça parte da Zion School
            </span>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              O futuro começa com{" "}
              <span className="text-accent-light">uma escolha.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Uma educação fundamentada em princípios eternos e comprometida
              com a formação de alunos preparados para a vida.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-bold text-white transition hover:bg-secondary-light"
              >
                Quero conhecer a Zion
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#processo"
                className="inline-flex items-center justify-center rounded-md border border-white/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-primary"
              >
                Conheça o processo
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
              Uma nova jornada começa aqui
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Escolher uma escola é escolher o futuro que queremos construir.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Sabemos que a escolha de uma instituição de ensino é uma decisão
              importante para toda a família. Por isso, queremos que você
              conheça nossa proposta, nossos princípios e nossa visão de
              educação.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              Nossa equipe está preparada para conversar com você, esclarecer
              dúvidas e apresentar os próximos passos para o ingresso na Zion
              School.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                <HeartHandshake size={26} />
              </div>

              <div>
                <h3 className="font-bold text-primary">
                  Uma parceria com as famílias
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Educação construída em conjunto.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="h-[420px] rounded-sm bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85')",
              }}
              role="img"
              aria-label="Aluno em ambiente escolar"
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

      {/* PROCESSO */}
      <section id="processo" className="bg-surface-soft py-24">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Como começar
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Seu caminho para fazer parte da Zion.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Nossa equipe acompanhará sua família durante o processo,
              apresentando as orientações necessárias em cada etapa.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative border-t-4 border-secondary bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-4xl font-bold text-secondary/20">
                    {step.number}
                  </span>

                  <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEGMENTOS */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Etapas de formação
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Uma jornada de aprendizado em cada fase da vida.
            </h2>

            <p className="mt-5 leading-8 text-text-secondary">
              Conheça os segmentos apresentados pela Zion School e descubra
              mais sobre cada etapa da formação.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {segments.map((segment) => (
              <Link
                key={segment.title}
                href={segment.href}
                className="group flex items-start gap-5 border border-black/5 bg-surface-soft p-7 transition duration-300 hover:border-secondary hover:bg-white hover:shadow-lg sm:p-9"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition group-hover:bg-secondary">
                  <GraduationCap size={23} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-primary sm:text-xl">
                    {segment.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-text-secondary">
                    {segment.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-secondary">
                    Conhecer segmento
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIANÇA */}
      <section className="bg-primary py-24">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent-light">
              Uma escolha com propósito
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Mais do que uma matrícula, o início de uma parceria.
            </h2>

            <p className="mt-6 leading-8 text-white/75">
              Acreditamos que a educação acontece em uma relação de confiança
              entre escola, aluno e família. Queremos caminhar juntos na
              construção de uma formação que ultrapassa os limites da sala
              de aula.
            </p>

            <Link
              href="/sobre"
              className="mt-9 inline-flex items-center gap-3 font-bold text-accent-light transition hover:text-white"
            >
              Conheça nossa história
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="bg-white/10 p-7">
              <ShieldCheck size={30} className="text-accent-light" />
              <h3 className="mt-5 text-lg font-bold text-white">
                Princípios e valores
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Uma formação orientada por valores cristãos e princípios
                que acompanham o aluno ao longo da vida.
              </p>
            </div>

            <div className="bg-white/10 p-7">
              <BookOpen size={30} className="text-accent-light" />
              <h3 className="mt-5 text-lg font-bold text-white">
                Excelência acadêmica
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Compromisso com o conhecimento e com o desenvolvimento
                das capacidades de cada aluno.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Ficou com dúvidas?
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Perguntas frequentes sobre matrículas.
            </h2>
          </div>

          <div className="mx-auto max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {faqs.map((faq, index) => (
              <div key={index} className="py-7">
                <h3 className="text-lg font-bold text-primary">
                  {faq.question}
                </h3>

                <p className="mt-3 leading-7 text-text-secondary">
                  {faq.answer}
                </p>
              </div>
            ))}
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
            Estamos prontos para receber sua família
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Vamos conversar sobre o futuro do seu filho?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/85">
            Entre em contato com nossa equipe e descubra como iniciar
            essa jornada com a Zion School.
          </p>

          <Link
            href="/contato"
            className="mt-10 inline-flex items-center justify-center gap-3 rounded-md bg-white px-8 py-4 text-sm font-bold text-secondary transition hover:bg-accent-light hover:text-primary"
          >
            Falar com a equipe
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
