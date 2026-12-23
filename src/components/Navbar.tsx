"use client";

import React from "react";
import Image from "next/image";
import { CONTACT } from "@/data/portfolio";
import { ArrowDownRightIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#formacao", label: "Formação" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-400/10 bg-[#0B0F19]/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          aria-label="Luiz Carlos Farjanes Junior — Início"
          className="group flex items-center transition-opacity hover:opacity-90"
        >
          <Image
            src="/imagens/logo_horizontal.webp"
            alt="Farjanes — Infraestrutura e Suporte de TI"
            width={329}
            height={96}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2563EB]/60 bg-[#2563EB]/20 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#06B6D4] hover:bg-[#2563EB]/35"
        >
          <span>Orçamento</span>
          <ArrowDownRightIcon className="h-3.5 w-3.5 text-[#06B6D4]" />
        </a>
      </div>
    </header>
  );
}
