"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDUCATION } from "@/data/portfolio";
import { BadgeChipIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".edu-badge-card");
      if (!cards.length) return;

      gsap.set(cards, { x: -32, opacity: 0 });

      ScrollTrigger.create({
        trigger: section,
        start: "top 92%",
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            x: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="formacao"
      ref={sectionRef}
      className="relative border-t border-slate-400/10 bg-[#0D1322]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4] uppercase">
            // Formação Acadêmica &amp; Técnica
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Base sólida em sistemas e tecnologia industrial
          </h2>
        </div>

        {/* 3 Digital ID Badge Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="edu-badge-card">
              <div className="glass-card group relative h-full overflow-hidden rounded-2xl p-6 transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-[#06B6D4]/45">
                {/* Digital badge top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB]" />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-[#06B6D4]">
                    {edu.credentialCode}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#06B6D4]/25 bg-[#0B0F19]/90 text-[#06B6D4]">
                    <BadgeChipIcon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5">
                  <span className="inline-block rounded bg-[#2563EB]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#93C5FD]">
                    {edu.level}
                  </span>

                  <h3 className="mt-3 font-display text-lg leading-snug font-semibold text-[#F8FAFC]">
                    {edu.degree}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-400/15 pt-4 font-mono text-xs">
                  <span className="font-semibold text-[#F8FAFC]">
                    {edu.institution}
                  </span>
                  <span className="text-[#94A3B8]">{edu.period}</span>
                </div>

                {edu.extra && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#10B981]/25 bg-[#10B981]/10 px-3 py-1.5 font-mono text-[11px] text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    <span>+ {edu.extra}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
