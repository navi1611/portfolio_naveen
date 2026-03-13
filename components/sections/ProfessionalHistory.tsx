import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export interface ExperienceItem {
  title: string;
  period: string;
  periodAccent?: boolean;
  description: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Software Engineer",
    period: "2026 — Present",
    periodAccent: true,
    description: [
      "Leading the architectural transition from legacy systems to high-performance microservices.",
      "Spearheaded the development of core payment infrastructures and automated deployment pipelines,",
      "achieving a 40% reduction in delivery cycles.",
    ],
    tags: ["Python", "Django", "Docker"],
  },
  {
    title: "FullStack Developer",
    period: "2023 — 2026",
    description: [
      "Developed sophisticated, pixel-perfect user interfaces for enterprise-level applications. Implemented",
      "comprehensive testing frameworks and SEO strategies that resulted in significant growth in organic",
      "user acquisition.",
    ],
    tags: ["React", "Next.js", "Node", "Express", "Nest"],
  },
];

function ExperienceEntry({
  title,
  period,
  periodAccent,
  description,
  tags,
  isFirst,
}: ExperienceItem & { isFirst: boolean }) {
  return (
    <div className="relative border-l border-border pl-6 sm:pl-8 md:pl-10">
      {/* Timeline bullet */}
      <div
        className={`absolute -left-2 top-0.5 h-3 w-3 rounded-full sm:top-1 sm:h-4 sm:w-4 ${
          isFirst ? "bg-primary shadow-[0_0_0_6px_rgba(0,200,83,0.1)]" : "bg-white/10"
        }`}
      />
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <h3 className="text-lg font-bold leading-7 text-white sm:text-xl md:text-2xl md:leading-8">
            {title}
          </h3>
          <span
            className={`text-[11px] font-bold uppercase tracking-[1.2px] sm:text-xs ${
              periodAccent ? "text-primary" : "text-muted-dark"
            }`}
          >
            {period}
          </span>
        </div>
        <div className="max-w-[768px]">
          <p className="text-sm font-normal leading-5 text-muted sm:text-base sm:leading-[26px]">
            {description.map((line, i) => (
              <span key={i}>
                {line}
                {i < description.length - 1 && " "}
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-0 sm:pt-1">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfessionalHistory() {
  return (
    <Section className="w-full pl-20 pr-20 py-8 sm:py-10 md:py-14">
      <Container maxWidth="lg" className="flex flex-col gap-6 sm:gap-8">
        <SectionHeading title="Professional History" className="gap-2 [&>div]:gap-2" />
        <div className="flex flex-col gap-6 sm:gap-8">
          {experiences.map((exp, i) => (
            <ExperienceEntry key={exp.title} {...exp} isFirst={i === 0} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
