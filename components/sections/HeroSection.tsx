"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden pl-20 pr-20 py-8 sm:py-10 md:py-14">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          background: `radial-gradient(ellipse 170px 128px at calc(100% + 80px) -80px, rgba(0,200,83,0.05) 0%, transparent 100%)`,
        }}
      />
      {/* Blur orb top-right - smaller / hidden on small screens */}
      <div className="absolute -right-20 -top-20 hidden h-48 w-48 opacity-60 sm:flex md:-right-[132px] md:-top-[132px] md:h-[455px] md:w-[455px] md:opacity-100">
        <div className="h-full w-full rotate-12 rounded-full border border-primary/10 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-[20px] md:h-[384px] md:w-[384px]" />
      </div>
      {/* Blur shape bottom-left - hidden on mobile */}
      <div className="absolute bottom-[24%] left-[-72px] top-[69%] hidden h-[76px] w-[304px] -skew-x-[42deg] scale-y-75 rotate-[-2.64deg] rounded-[40px] border border-primary/10 bg-gradient-to-br from-primary/10 to-transparent opacity-50 backdrop-blur-[20px] md:block" />

      <Container maxWidth="xl" className="relative z-10 grid max-w-[1280px] grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
        {/* Left: Copy + CTA */}
        <div className="flex flex-col gap-3 self-center sm:gap-4 md:gap-5">
          <Badge label="Available for new projects" />
          <div className="flex flex-col">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl sm:tracking-[-0.02em] md:text-6xl md:leading-[1.05] lg:text-7xl xl:text-hero xl:leading-[96px] xl:tracking-[-4.8px]">
              Architecting
            </h1>
            <span className="text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl xl:text-hero xl:leading-[96px] xl:tracking-[-4.8px]">
              Scalable AI.
            </span>
          </div>
          <p className="max-w-[512px] text-base font-light leading-6 text-muted sm:text-lg sm:leading-7 md:text-xl">
            Focused on engineering robust full-stack architectures and
            high-performance AI systems for the modern web.
          </p>
          <div className="flex flex-col gap-2 pt-0 sm:flex-row sm:gap-3 md:gap-4">
            <Button variant="primary">View Projects</Button>
            <Link
              href="#contact-form"
              className="inline-flex flex-row items-center justify-center shrink-0 border border-border-light text-white hover:bg-white/5 px-6 py-3.5 rounded-full text-[11px] font-bold tracking-[1.2px] uppercase leading-4 min-h-[44px] sm:px-[41px] sm:py-[17px] sm:text-[12px] transition-colors duration-200"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        {/* Right: Stat cards — 2x2 grid, compact */}
        <div className="grid grid-cols-2 gap-2 self-center sm:gap-3">
          <div>
            <StatCard value="03+" label="Years Industry Experience" />
          </div>
          <div>
            <StatCard value="4.2k" label="Global Commits" accent />
          </div>
          <div>
            <StatCard value="24" label="Deployed Modules" />
          </div>
          <div>
            <StatCard value="99.9" label="Uptime Stability" accent />
          </div>
        </div>
      </Container>
    </section>
  );
}
