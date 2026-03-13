"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ASSETS } from "@/lib/constants";

export interface ProjectCardData {
  id: string;
  title: string;
  description: string[];
  techPrimary: string;
  techSecondary: string;
  iconSrc: string;
  caseStudyHref?: string;
}

const projects: ProjectCardData[] = [
  {
    id: "1",
    title: "E-Commerce Core",
    description: [
      "Headless commerce engine with complex",
      "state management and custom checkout",
      "flows.",
    ],
    techPrimary: "REACT",
    techSecondary: "NODE.JS",
    iconSrc: ASSETS.projectIcons.ecommerce,
    caseStudyHref: "#",
  },
  {
    id: "2",
    title: "AI Analytics Suite",
    description: [
      "Real-time predictive analysis dashboard",
      "powered by deep learning models.",
    ],
    techPrimary: "PYTHON",
    techSecondary: "AWS",
    iconSrc: ASSETS.projectIcons.analytics,
    caseStudyHref: "#",
  },
  {
    id: "3",
    title: "Automation Engine",
    description: [
      "Enterprise-grade workflow automation",
      "servicing 10k+ daily active operations.",
    ],
    techPrimary: "NEXT.JS",
    techSecondary: "POSTGRES",
    iconSrc: ASSETS.projectIcons.automation,
    caseStudyHref: "#",
  },
];

function ProjectCard({
  title,
  description,
  techPrimary,
  techSecondary,
  iconSrc,
  caseStudyHref,
}: ProjectCardData) {
  return (
    <article className="flex min-h-[320px] flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:min-h-[360px] sm:rounded-3xl sm:p-6 md:h-[400px] md:rounded-[32px] md:p-[41px]">
      <div className="relative min-h-[140px] w-full sm:min-h-[196px]">
        <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Image
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className="h-4 w-4 object-contain sm:h-5 sm:w-4"
            unoptimized
          />
        </div>
        <h3 className="absolute left-0 right-0 top-14 text-lg font-bold text-white sm:top-20 sm:text-card-title">
          {title}
        </h3>
        <p className="absolute left-0 right-0 top-[88px] text-xs font-normal leading-5 text-muted-dark sm:top-[126px] sm:text-sm sm:leading-[22.75px]">
          {description.join(" ")}
        </p>
      </div>
      <div className="border-t border-border pt-4 sm:pt-6 md:pt-[33px]">
        <div className="flex flex-wrap gap-2 text-[9px] font-bold sm:gap-4 sm:text-[10px]">
          <span className="text-primary">{techPrimary}</span>
          <span className="text-muted-darker">{techSecondary}</span>
        </div>
        <a
          href={caseStudyHref}
          className="mt-4 flex min-h-[44px] items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-white hover:text-primary sm:mt-6"
        >
          Case Study
          <Image
            src={ASSETS.arrowRight}
            alt=""
            width={10}
            height={10}
            className="h-[9.333px] w-[9.333px]"
            unoptimized
          />
        </a>
      </div>
    </article>
  );
}

export function SelectedDeployments() {
  return (
    <Section variant="black" className="w-full pl-20 pr-20 py-10 sm:py-14 md:py-20">
      <Container maxWidth="2xl" className="flex flex-col gap-6 sm:gap-8 md:gap-12">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-[448px] flex-col gap-4">
            <SectionHeading
              title="Selected Deployments"
              subtitle="Highlighting key projects in AI integration and full-stack architecture."
            />
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4">
            <Button variant="filter-active">All</Button>
            <Button variant="filter">AI</Button>
            <Button variant="filter">Systems</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-x-8 md:gap-y-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
