"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT } from "@/data/portfolio";
import { HeroScene3D } from "./HeroScene3D";
import { ChevronDownIcon, ShieldCheckIcon, WhatsAppIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle entrance stagger for hero text
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      // ScrollTrigger drives 3D zoom-out & Y-rotation + text/portrait parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (textWrapRef.current) {
        gsap.to(textWrapRef.current, {
          yPercent: -14,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: -7,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0B0F19] pt-20 pb-14 lg:pt-24 lg:pb-16"
    >
      {/* Subtle radial ambient glow + tech grid (pure gradient, zero blur filter) */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-55" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(620px circle at 78% 22%, rgba(37,99,235,0.22) 0%, rgba(6,182,212,0.1) 38%, transparent 72%)",
        }}
      />

      {/* Interactive 3D wireframe server cube & topological mesh */}
      <HeroScene3D scrollProgressRef={scrollProgressRef} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Copy & CTAs */}
        <div ref={textWrapRef} className="lg:col-span-7">
          {/* Status badge */}
          <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#10B981]/30 bg-[#131B2E]/85 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="status-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-[#F8FAFC] sm:text-xs">
              Disponível para Consultoria e Suporte de TI — Baixada Santista e Remoto
            </span>
          </div>

          <h1 className="hero-stagger font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            Luiz Carlos{" "}
            <span className="bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#06B6D4] bg-clip-text text-transparent">
              Farjanes Junior
            </span>
          </h1>

          <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg lg:text-[19px]">
            Analista de Suporte Técnico (N1/N2) e Infraestrutura de TI —{" "}
            <span className="font-medium text-[#F8FAFC]">
              +20 anos garantindo estabilidade em redes, servidores e suporte corporativo
            </span>
            .
          </p>

          {/* CTAs */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_30px_-6px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_0_36px_-4px_rgba(6,182,212,0.55)]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#F8FAFC]" />
              <span>Solicitar Orçamento</span>
            </a>

            <a
              href="#trajetoria"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-[#131B2E]/70 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-all hover:border-[#06B6D4]/60 hover:bg-[#131B2E]"
            >
              <span>Ver Experiência</span>
              <ChevronDownIcon className="h-4 w-4 text-[#06B6D4]" />
            </a>
          </div>

          {/* Quick technical telemetry strip */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-400/15 pt-5 font-mono text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheckIcon className="h-4 w-4 text-[#06B6D4]" />
              SLA Corporativo &amp; Setor Público
            </span>
            <span className="text-slate-600">|</span>
            <span>WINDOWS SERVER · AD · REDES · SAP</span>
          </div>
        </div>

        {/* Right column: Integrated portrait */}
        <div
          ref={portraitWrapRef}
          className="hero-stagger relative mx-auto w-full max-w-[360px] sm:max-w-[390px] lg:col-span-5 lg:max-w-[410px]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#06B6D4]/25 bg-[#131B2E]/90 p-2 shadow-[0_20px_50px_-24px_rgba(6,182,212,0.32)]">
            {/* Subtle corner brackets */}
            <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-4 w-4 border-t-2 border-l-2 border-[#06B6D4]/80" />
            <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-4 w-4 border-t-2 border-r-2 border-[#06B6D4]/80" />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-4 w-4 border-r-2 border-b-2 border-[#2563EB]/80" />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-4 w-4 border-b-2 border-l-2 border-[#2563EB]/80" />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0B0F19]">
              <Image
                src="/imagens/hero-foto.webp"
                alt="Retrato corporativo de Luiz Carlos Farjanes Junior em ambiente de servidores de TI"
                width={1200}
                height={1600}
                priority
                sizes="(max-width: 1024px) 390px, 410px"
                className="hero-portrait-mask h-full w-full object-cover object-top"
              />
              {/* Bottom gradient integration into #0B0F19 */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/75 to-transparent" />

              {/* Compact HUD caption inside bottom fade */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-slate-400/15 bg-[#0B0F19]/80 px-3 py-2 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#06B6D4] uppercase">
                    INFRAESTRUTURA &amp; SUPORTE
                  </p>
                  <p className="text-xs font-medium text-[#F8FAFC]">
                    Baixada Santista · Remoto Brasil
                  </p>
                </div>
                <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
                  ONLINE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
