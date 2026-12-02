
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Zion School. Estamos à disposição para conversar com sua família e apresentar nossa proposta educacional.",
};

const contactItems = [
  {
    icon: Phone,
    title: "Telefone",
    description: "Entre em contato com nossa equipe.",
    value: "Telefone da escola",
    detail: "Informação a confirmar",
  },
  {
    icon: Mail,
    title: "E-mail",
    description: "Envie suas dúvidas e solicitações.",
    value: "E-mail institucional",
    detail: "Informação a confirmar",
  },
  {
    icon: MapPin,
    title: "Localização",
    description: "Venha conhecer nossa escola.",
    value: "Nova Iguaçu - RJ",
    detail: "Endereço completo a confirmar",
  },
  {
    icon: Clock,
    title: "Atendimento",
    description: "Nossa equipe está pronta para atender você.",
    value: "Horários de atendimento",
    detail: "Consulte nossa equipe",
  },
];

export default function ContatoPage() {
  return (
    <main className="overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate flex min-h-[520px] items-center sm:min-h-[580px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary/40" />

        <div className="container-custom w-full py-24">
          <div className="max-w-3xl">
            <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-accent-light">
              Estamos aqui para você
            </span>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Vamos conversar sobre{" "}
              <span className="text-accent-light">
                o futuro?
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Será um prazer conhecer sua família, responder suas dúvidas
              e apresentar tudo o que a Zion School tem a oferecer.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/matriculas"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-bold text-white transition hover:bg-secondary-light"
              >
                Informações sobre matrículas
                <ArrowRight size={18} />
              </Link>

              <a
                href="#formulario"
                className="inline-flex items-center justify-center rounded-md border border-white/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-primary"
              >
                Envie uma mensagem
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-secondary sm:block" />
      </section>

      {/* INTRODUÇÃO */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Entre em contato
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Estamos prontos para ouvir você.
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Sabemos que cada família tem suas dúvidas, expectativas
              e objetivos. Queremos tornar esse primeiro contato simples,
              acolhedor e transparente.
            </p>
          </div>
        </div>
      </section>

      {/* CANAIS DE CONTATO */}
      <section className="pb-24">
        <div className="container-custom">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="border-t-4 border-secondary bg-surface-soft p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-text-secondary">
                    {item.description}
                  </p>

                  <p className="mt-5 font-bold text-secondary">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-text-secondary">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section id="formulario" className="bg-surface-soft py-24">
        <div className="container-custom grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-32">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Fale conosco
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Como podemos ajudar sua família?
            </h2>

            <p className="mt-6 leading-8 text-text-secondary">
              Preencha o formulário ao lado com seus dados e sua mensagem.
              Nossa equipe poderá entrar em contato para conversar sobre
              suas necessidades e apresentar a escola.
            </p>

            <div className="mt-10 border-l-4 border-secondary bg-white p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
                  <MessageCircle size={21} />
                </div>

                <h3 className="font-bold text-primary">
                  Prefere conversar diretamente?
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-text-secondary">
                Você também pode utilizar nosso atendimento pelo WhatsApp
                para tirar dúvidas e solicitar informações sobre matrículas.
              </p>

              <p className="mt-5 text-sm font-bold text-secondary">
                Utilize o botão de WhatsApp disponível nesta página.
              </p>
            </div>
          </div>

          <div className="bg-white p-7 shadow-sm sm:p-10 lg:p-12">
            <div className="mb-9">
              <h3 className="text-2xl font-bold text-primary">
                Envie sua mensagem
              </h3>

              <p className="mt-2 text-sm leading-7 text-text-secondary">
                Preencha os campos abaixo. Todos os campos marcados
                são obrigatórios.
              </p>
            </div>

            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Nome completo *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Digite seu nome"
                  required
                  className="w-full rounded-sm border border-black/15 bg-background px-4 py-4 text-sm text-text outline-none transition placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/10"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-primary"
                  >
                    E-mail *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    required
                    className="w-full rounded-sm border border-black/15 bg-background px-4 py-4 text-sm text-text outline-none transition placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-primary"
                  >
                    Telefone / WhatsApp *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(21) 99999-9999"
                    required
                    className="w-full rounded-sm border border-black/15 bg-background px-4 py-4 text-sm text-text outline-none transition placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Assunto *
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className="w-full rounded-sm border border-black/15 bg-background px-4 py-4 text-sm text-text outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/10"
                >
                  <option value="" disabled>
                    Selecione um assunto
                  </option>
                  <option value="matriculas">Informações sobre matrículas</option>
                  <option value="visita">Agendamento de visita</option>
                  <option value="segmentos">Informações sobre os segmentos</option>
                  <option value="outros">Outros assuntos</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Sua mensagem *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Escreva sua mensagem..."
                  required
                  className="w-full resize-none rounded-sm border border-black/15 bg-background px-4 py-4 text-sm text-text outline-none transition placeholder:text-text-secondary/60 focus:border-secondary focus:ring-2 focus:ring-secondary/10"
                />
              </div>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-secondary px-7 py-4 text-sm font-bold text-white transition hover:bg-secondary-light sm:w-auto"
              >
                Enviar mensagem
                <Send size={17} />
              </button>

              <p className="text-xs leading-6 text-text-secondary">
                Formulário demonstrativo. O envio será habilitado
                na etapa de integração.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                Onde estamos
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-primary sm:text-4xl">
                Venha conhecer a Zion School.
              </h2>

              <p className="mt-6 leading-8 text-text-secondary">
                Será um prazer receber você e sua família para apresentar
                nossa proposta educacional e conversar sobre o futuro
                dos seus filhos.
              </p>

              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-primary">
                    Nossa localização
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-text-secondary">
                    Nova Iguaçu - Rio de Janeiro.
                    <br />
                    Endereço completo será inserido após confirmação.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-primary">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute left-1/4 top-0 h-full w-px bg-white" />
                <div className="absolute left-1/2 top-0 h-full w-px bg-white" />
                <div className="absolute left-3/4 top-0 h-full w-px bg-white" />
                <div className="absolute left-0 top-1/4 h-px w-full bg-white" />
                <div className="absolute left-0 top-1/2 h-px w-full bg-white" />
                <div className="absolute left-0 top-3/4 h-px w-full bg-white" />
              </div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/20 bg-secondary text-white shadow-xl">
                  <MapPin size={36} />
                </div>

                <span className="mt-6 text-2xl font-bold tracking-[0.2em] text-white">
                  ZION SCHOOL
                </span>

                <p className="mt-3 text-sm text-white/75">
                  Nova Iguaçu - RJ
                </p>

                <span className="mt-8 border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-widest text-accent-light">
                  Mapa será integrado aqui
                </span>
              </div>

              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            </div>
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
            O próximo passo começa com uma conversa
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Estamos esperando por você e sua família.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/85">
            Conheça a Zion School e descubra uma educação que une
            conhecimento, princípios e propósito.
          </p>

          <Link
            href="/matriculas"
            className="mt-10 inline-flex items-center justify-center gap-3 rounded-md bg-white px-8 py-4 text-sm font-bold text-secondary transition hover:bg-accent-light hover:text-primary"
          >
            Conheça o processo de matrículas
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
