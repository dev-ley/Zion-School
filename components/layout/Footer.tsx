
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const institutionalLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre a Zion", href: "/sobre" },
  { label: "Proposta pedagógica", href: "/proposta-pedagogica" },
  { label: "Nossa estrutura", href: "/estrutura" },
  { label: "Matrículas", href: "/matriculas" },
  { label: "Contato", href: "/contato" },
];

const segmentLinks = [
  { label: "Zion Kids", href: "/segmentos/zion-kids" },
  { label: "Fundamental I", href: "/segmentos/fundamental-1" },
  { label: "Fundamental II", href: "/segmentos/fundamental-2" },
  { label: "Ensino Médio", href: "/segmentos/ensino-medio" },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.6V13h2.7v8h3.1Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border-[75px] border-white/[0.025]" />

      <div className="container-custom relative z-10">
        <div className="grid gap-14 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Marca */}
          <div>
            <Link href="/" className="inline-flex flex-col">
              <span className="font-heading text-4xl font-black tracking-[0.12em] text-white">
                ZION
                <span className="text-secondary-light">.</span>
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.45em] text-accent-light">
                School
              </span>
            </Link>

            <p className="mt-7 max-w-xs text-sm leading-7 text-white/65">
              Educação cristã que forma para a vida. Conhecimento,
              princípios e propósito caminhando juntos na formação de
              cada geração.
            </p>

            {/* Redes sociais */}
            <div className="mt-7 flex items-center gap-3">
              {[
                {
                  icon: <InstagramIcon />,
                  href: "#",
                  label: "Instagram",
                },
                {
                  icon: <FacebookIcon />,
                  href: "#",
                  label: "Facebook",
                },
                {
                  icon: <YoutubeIcon />,
                  href: "#",
                  label: "YouTube",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Institucional */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Institucional
            </h3>

            <span className="mt-3 block h-1 w-10 rounded-full bg-secondary" />

            <ul className="mt-7 space-y-4">
              {institutionalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-accent-light"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Segmentos */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Segmentos de ensino
            </h3>

            <span className="mt-3 block h-1 w-10 rounded-full bg-secondary" />

            <ul className="mt-7 space-y-4">
              {segmentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-accent-light"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Fale conosco
            </h3>

            <span className="mt-3 block h-1 w-10 rounded-full bg-secondary" />

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-accent-light" />
                <p className="text-sm leading-6 text-white/65">
                  Endereço da escola
                  <br />
                  Nova Iguaçu - RJ
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-accent-light" />
                <span className="text-sm text-white/65">
                  Telefone / WhatsApp
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent-light" />
                <span className="text-sm text-white/65">
                  E-mail institucional
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 shrink-0 text-accent-light" />
                <p className="text-sm leading-6 text-white/65">
                  Atendimento
                  <br />
                  Consulte nossos horários.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa inferior */}
        <div className="border-t border-white/15 py-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} Zion School. Todos os direitos
              reservados.
            </p>

            <p className="font-heading text-sm italic text-accent-light">
              O futuro começa com princípios eternos.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
