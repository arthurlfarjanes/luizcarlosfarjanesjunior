"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { ServiceIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

function ServiceBentoCard({ service }: { service: ServiceItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    // Subtle 3D tilt
    const rotateY = ((x / rect.width) - 0.5) * 7;
    const rotateX = -((y / rect.height) - 0.5) * 7;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`bento-card service-bento-item glass-card flex flex-col justify-between rounded-2xl p-6 transition-[transform,border-color] duration-300 ease-out ${service.spanClass}`}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#06B6D4]/30 bg-[#0B0F19]/90 text-[#06B6D4]">
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] tracking-widest text-[#94A3B8]">
            {service.code}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold text-[#F8FAFC]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {service.description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-400/10 pt-4">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[#2563EB]/25 bg-[#0B0F19]/80 px-2.5 py-1 font-mono text-[11px] text-[#06B6D4]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-bento-item", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className="relative bg-[#0B0F19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4] uppercase">
            // Serviços Especializados
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Infraestrutura estável e suporte técnico orientado a continuidade
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Atuação completa do atendimento ao usuário final à administração de servidores, redes e sistemas corporativos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service) => (
            <ServiceBentoCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
