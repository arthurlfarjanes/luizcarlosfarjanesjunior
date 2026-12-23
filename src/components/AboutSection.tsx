"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT } from "@/data/portfolio";
import { ArrowDownRightIcon, DocumentIcon, ShieldCheckIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (photoParallaxRef.current) {
        gsap.fromTo(
          photoParallaxRef.current,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.from(".about-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-slate-400/10 bg-[#0D1322]/55 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left column: HUD framed photo with parallax & Z-hover elevation */}
        <div className="lg:col-span-5">
          <div ref={photoParallaxRef} className="hud-frame-wrap mx-auto max-w-[420px]">
            <div className="hud-frame-inner relative rounded-2xl border border-[#06B6D4]/25 bg-[#131B2E]/80 p-3">
              {/* HUD corner brackets */}
              <span className="pointer-events-none absolute -top-1 -left-1 h-7 w-7 border-t-2 border-l-2 border-[#06B6D4]" />
              <span className="pointer-events-none absolute -top-1 -right-1 h-7 w-7 border-t-2 border-r-2 border-[#06B6D4]" />
              <span className="pointer-events-none absolute -right-1 -bottom-1 h-7 w-7 border-r-2 border-b-2 border-[#2563EB]" />
              <span className="pointer-events-none absolute -bottom-1 -left-1 h-7 w-7 border-b-2 border-l-2 border-[#2563EB]" />

              {/* HUD top metadata strip */}
              <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-wider text-[#94A3B8]">
                <span className="text-[#06B6D4]">SYS.PROFILE // LCFJ</span>
                <span>EXP: +20 ANOS</span>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0B0F19]">
                <Image
                  src="/imagens/sobre-foto.webp"
                  alt="Luiz Carlos Farjanes Junior em sala de servidores e bancada de infraestrutura de TI"
                  width={1200}
                  height={1600}
                  sizes="(max-width: 1024px) 420px, 420px"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0F19]/90 via-[#0B0F19]/35 to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between font-mono text-[11px] text-[#F8FAFC]">
                  <span>OPERAÇÕES &amp; INFRA</span>
                  <span className="text-[#10B981]">● ATIVO</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Executive summary */}
        <div className="lg:col-span-7">
          <p className="about-reveal font-mono text-xs font-medium tracking-widest text-[#06B6D4] uppercase">
            // Sobre o Profissional
          </p>

          <h2 className="about-reveal mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Mão na massa em infraestrutura com visão de gestão operacional
          </h2>

          <p className="about-reveal mt-5 text-base leading-relaxed text-[#94A3B8]">
            Com mais de duas décadas dedicadas à Tecnologia da Informação, construí uma carreira que combina{" "}
            <strong className="font-semibold text-[#F8FAFC]">
              atuação prática em suporte técnico (N1/N2), servidores, Active Directory e redes corporativas
            </strong>{" "}
            com sólida maturidade na condução de equipes e processos.
          </p>

          <p className="about-reveal mt-4 text-base leading-relaxed text-[#94A3B8]">
            Durante <strong className="font-semibold text-[#F8FAFC]">8 anos como Encarregado Técnico na Vicentini Informática</strong>, liderei operações de assistência técnica, padronizei fluxos de atendimento e elevei o controle de qualidade — experiência que hoje se reflete em diagnósticos mais rápidos, comunicação clara com gestores e redução real de indisponibilidade tanto em empresas privadas quanto no setor público.
          </p>

          <div className="about-reveal mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#06B6D4]">
                <ShieldCheckIcon className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">ESTABILIDADE</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Prevenção de falhas críticas em redes, servidores e estações de trabalho.
              </p>
            </div>

            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#06B6D4]">
                <ShieldCheckIcon className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">GOVERNANÇA</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Fluxos organizados, documentação técnica e controle rigoroso de acessos.
              </p>
            </div>

            <div className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#06B6D4]">
                <ShieldCheckIcon className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold">CONFIANÇA</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Vivência em ambientes corporativos (Dell, Sonda) e setor público.
              </p>
            </div>
          </div>

          <div className="about-reveal mt-7">
            <a
              href={CONTACT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-[#2563EB]/45 bg-[#131B2E] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#06B6D4] hover:bg-[#17223B]"
            >
              <DocumentIcon className="h-4 w-4 text-[#06B6D4]" />
              <span>Ver Currículo Completo (PDF)</span>
              <ArrowDownRightIcon className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06B6D4]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
