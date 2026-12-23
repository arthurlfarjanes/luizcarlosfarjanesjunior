"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AUTHORITY_METRICS, ENVIRONMENTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function AuthoritySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".authority-counter");

      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      gsap.from(".authority-card", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Indicadores de autoridade e ambientes atendidos"
      className="relative border-y border-slate-400/10 bg-[#0D1322]/75 py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 4 animated authority counters */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUTHORITY_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className="authority-card glass-card rounded-xl p-5 transition-colors hover:border-[#06B6D4]/35"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#06B6D4]">
                  0{idx + 1} // KPI
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span
                  className="authority-counter whitespace-nowrap font-display text-2xl font-bold tracking-tight text-[#F8FAFC] xl:text-3xl"
                  data-target={metric.target}
                  data-prefix={metric.prefix}
                  data-suffix={metric.suffix}
                >
                  {metric.prefix}0{metric.suffix}
                </span>
                {metric.displayOverride && (
                  <span className="whitespace-nowrap font-mono text-[11px] text-[#06B6D4]">
                    {metric.displayOverride}
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Monochromatic client/environment strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-400/10 pt-7 lg:flex-row lg:items-center">
          <p className="shrink-0 font-mono text-xs tracking-wider text-[#94A3B8] uppercase">
            Experiência em ambientes como:
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {ENVIRONMENTS.map((name) => (
              <span
                key={name}
                className="font-display text-sm font-semibold tracking-wide text-slate-400/80 transition-colors hover:text-[#F8FAFC] sm:text-base"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
