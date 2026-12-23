"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AuthoritySection } from "@/components/AuthoritySection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { TimelineSection } from "@/components/TimelineSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactFooter } from "@/components/ContactFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 350);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F8FAFC]">
      <Navbar />
      <main>
        <HeroSection />
        <AuthoritySection />
        <ServicesSection />
        <AboutSection />
        <TimelineSection />
        <EducationSection />
      </main>
      <ContactFooter />
      <WhatsAppFloat />
    </div>
  );
}
