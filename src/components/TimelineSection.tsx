"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT, EXPERIENCES } from "@/data/portfolio";
import { ArrowDownRightIcon, DocumentIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current && trackRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 72%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");
      items.forEach((item) => {
        gsap.from(item, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trajetoria"
      ref={sectionRef}
      className="relative border-t border-slate-400/10 bg-[#0B0F19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-left md:text-center">
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4] uppercase">
            // Trajetória Profissional
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Mais de 20 anos de evolução contínua em TI
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Histórico consolidado em suporte corporativo, setor público, servidores e gestão técnica.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={trackRef} className="relative mt-14">
          {/* Base dim track */}
          <div className="absolute top-0 bottom-0 left-4 w-px bg-slate-700/60 md:left-1/2 md:-translate-x-1/2" />

          {/* Luminous scroll-filled line (#2563EB -> #06B6D4) */}
          <div
            ref={progressLineRef}
            className="absolute top-0 bottom-0 left-4 w-[2px] origin-top bg-gradient-to-b from-[#2563EB] via-[#06B6D4] to-[#10B981] shadow-[0_0_16px_rgba(6,182,212,0.75)] md:left-1/2 md:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className={`timeline-item relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Luminous node dot */}
                  <div
                    className="absolute top-6 left-4 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#06B6D4] bg-[#0B0F19] shadow-[0_0_14px_rgba(6,182,212,0.85)] md:left-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-10 w-auto md:ml-0 md:w-[calc(50%-2.25rem)] ${
                      isLeft ? "md:pr-2" : "md:pl-2"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-5 transition-colors hover:border-[#06B6D4]/40 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#06B6D4]">
                          {exp.period}
                        </span>
                        <span className="font-mono text-xs text-[#94A3B8]">
                          {exp.role}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                        {exp.company}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {exp.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-slate-400/15 bg-[#0B0F19]/75 px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Resume PDF CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={CONTACT.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-xl border border-[#06B6D4]/35 bg-[#131B2E] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_12px_30px_-14px_rgba(6,182,212,0.4)] transition-all hover:-translate-y-0.5 hover:border-[#06B6D4] hover:bg-[#17223B]"
          >
            <DocumentIcon className="h-4 w-4 text-[#06B6D4]" />
            <span>Visualizar Currículo Completo</span>
            <span className="rounded bg-[#06B6D4]/15 px-2 py-0.5 font-mono text-[11px] font-medium text-[#06B6D4]">
              PDF
            </span>
            <ArrowDownRightIcon className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06B6D4]" />
          </a>
        </div>
      </div>
    </section>
  );
}
