
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Proposta Pedagógica", href: "/proposta-pedagogica" },
];

const segments = [
  { label: "Zion Kids", href: "/segmentos/zion-kids" },
  { label: "Fundamental I", href: "/segmentos/fundamental-1" },
  { label: "Fundamental II", href: "/segmentos/fundamental-2" },
  { label: "Ensino Médio", href: "/segmentos/ensino-medio" },
];

function ZionLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className="h-12 w-12 shrink-0"
      role="img"
      aria-label="Símbolo da Zion School"
    >
      {/* Escudo */}
      <path
        d="M120 60 H392 V250 C392 365 300 435 256 460 C212 435 120 365 120 250 Z"
        fill="#165A36"
        stroke="#D4AF37"
        strokeWidth="24"
        strokeLinejoin="round"
      />

      {/* Cruz */}
      <g fill="#D4AF37">
        <rect x="236" y="150" width="40" height="190" rx="2" />
        <rect x="170" y="210" width="172" height="34" rx="2" />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [segmentsOpen, setSegmentsOpen] = useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
    setSegmentsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-background/95 shadow-sm shadow-primary/5 backdrop-blur-md">
      <div className="container-custom">
        <div className="flex h-[84px] items-center justify-between gap-6">
          {/* Marca */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Zion School - Página inicial"
          >
            <ZionLogo />

            <div className="flex flex-col leading-none">
              <span className="font-heading text-[23px] font-black tracking-[0.12em] text-primary">
                ZION
              </span>
              <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.34em] text-secondary">
                School
              </span>
            </div>
          </Link>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-2 text-[13px] font-medium text-text transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:text-secondary hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}

            {/* Dropdown de segmentos */}
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-1.5 py-2 text-[13px] font-medium text-text transition-colors duration-300 hover:text-secondary"
              >
                Segmentos
                <ChevronDown
                  size={15}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full w-60 translate-y-3 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="overflow-hidden rounded-xl border border-primary/10 bg-white p-2 shadow-xl shadow-primary/10">
                  {segments.map((segment) => (
                    <Link
                      key={segment.href}
                      href={segment.href}
                      className="flex items-center rounded-lg px-4 py-3 text-sm text-text-secondary transition-colors duration-200 hover:bg-secondary/5 hover:text-secondary"
                    >
                      <span className="mr-3 h-1.5 w-1.5 rounded-full bg-secondary" />
                      {segment.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/estrutura"
              className="relative py-2 text-[13px] font-medium text-text transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:text-secondary hover:after:w-full"
            >
              Estrutura
            </Link>

            <Link
              href="/contato"
              className="relative py-2 text-[13px] font-medium text-text transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:text-secondary hover:after:w-full"
            >
              Contato
            </Link>
          </nav>

          {/* Ação desktop */}
          <Link
            href="/matriculas"
            className="group hidden min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-[12px] font-bold text-white shadow-md shadow-secondary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-dark hover:shadow-lg hover:shadow-secondary/30 lg:inline-flex"
          >
            Agendar visita
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* Botão mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/10 text-primary transition-colors hover:border-secondary/30 hover:bg-secondary/5 hover:text-secondary lg:hidden"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`overflow-hidden border-t border-primary/10 bg-background transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[650px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="container-custom flex flex-col py-5">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className="border-b border-primary/5 py-4 text-sm font-medium text-text transition-colors hover:text-secondary"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => setSegmentsOpen(!segmentsOpen)}
            className="flex items-center justify-between border-b border-primary/5 py-4 text-left text-sm font-medium text-text transition-colors hover:text-secondary"
            aria-expanded={segmentsOpen}
          >
            Segmentos
            <ChevronDown
              size={17}
              className={`transition-transform duration-300 ${
                segmentsOpen ? "rotate-180 text-secondary" : ""
              }`}
            />
          </button>

          {segmentsOpen && (
            <div className="border-b border-primary/5 bg-secondary/5 py-2 pl-4">
              {segments.map((segment) => (
                <Link
                  key={segment.href}
                  href={segment.href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 py-3 text-sm text-text-secondary transition-colors hover:text-secondary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  {segment.label}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/estrutura"
            onClick={closeMobileMenu}
            className="border-b border-primary/5 py-4 text-sm font-medium text-text transition-colors hover:text-secondary"
          >
            Estrutura
          </Link>

          <Link
            href="/contato"
            onClick={closeMobileMenu}
            className="border-b border-primary/5 py-4 text-sm font-medium text-text transition-colors hover:text-secondary"
          >
            Contato
          </Link>

          <Link
            href="/matriculas"
            onClick={closeMobileMenu}
            className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-sm font-bold text-white shadow-md shadow-secondary/20 transition-colors hover:bg-secondary-dark"
          >
            Agendar visita
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
