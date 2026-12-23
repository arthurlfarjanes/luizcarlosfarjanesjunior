"use client";

import React from "react";
import { CONTACT } from "@/data/portfolio";
import { FooterGlobe3D } from "./FooterGlobe3D";
import {
  ArrowDownRightIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";

export function ContactFooter() {
  return (
    <footer
      id="contato"
      className="relative overflow-hidden border-t border-slate-400/15 bg-[#0B0F19] pt-20 pb-12 lg:pt-24"
    >
      {/* Subtle 3D Particle Globe with SP coast beacon */}
      <FooterGlobe3D />

      {/* Readability gradient overlay over left side */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,15,25,0.92) 0%, rgba(11,15,25,0.72) 55%, rgba(11,15,25,0.38) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4] uppercase">
            // Contato Direto
          </p>

          <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Precisa estabilizar sua infraestrutura ou contar com suporte técnico experiente?
          </h2>

          <p className="mt-4 text-base text-[#94A3B8]">
            Atendimento ágil para demandas corporativas, contratos recorrentes de suporte N1/N2, consultoria em infraestrutura e projetos no setor público.
          </p>

          {/* Direct Action Buttons */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#10B981]/35 bg-[#131B2E]/92 p-4 transition-all hover:-translate-y-0.5 hover:border-[#10B981] hover:bg-[#131B2E]"
            >
              <div className="flex items-center justify-between text-[#10B981]">
                <WhatsAppIcon className="h-5 w-5" />
                <ArrowDownRightIcon className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] text-[#94A3B8]">WHATSAPP</p>
                <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                  {CONTACT.whatsappDisplay}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex flex-col justify-between rounded-xl border border-[#2563EB]/35 bg-[#131B2E]/92 p-4 transition-all hover:-translate-y-0.5 hover:border-[#06B6D4] hover:bg-[#131B2E]"
            >
              <div className="flex items-center justify-between text-[#06B6D4]">
                <MailIcon className="h-5 w-5" />
                <ArrowDownRightIcon className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] text-[#94A3B8]">E-MAIL</p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#F8FAFC] sm:text-[13px]">
                  {CONTACT.email}
                </p>
              </div>
            </a>

            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-400/25 bg-[#131B2E]/92 p-4 transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#131B2E]"
            >
              <div className="flex items-center justify-between text-[#60A5FA]">
                <LinkedInIcon className="h-5 w-5" />
                <ArrowDownRightIcon className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] text-[#94A3B8]">LINKEDIN</p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#F8FAFC] sm:text-[13px]">
                  /in/luizcarlosfarjanesjunior
                </p>
              </div>
            </a>
          </div>

          {/* Location telemetry badge */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-xl border border-slate-400/15 bg-[#131B2E]/90 px-4 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#10B981]/15 text-[#10B981]">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium text-[#F8FAFC]">
                {CONTACT.location}
              </p>
              <p className="font-mono text-[11px] text-[#94A3B8]">
                LITORAL DE SP · 23.9631° S, 46.3919° W
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-slate-400/10 pt-6 font-mono text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Luiz Carlos Farjanes Junior · Infraestrutura e Suporte de TI
          </p>
          <p className="text-slate-500">
            SISTEMA OPERACIONAL · ALTA DISPONIBILIDADE
          </p>
        </div>
      </div>
    </footer>
  );
}
