import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export interface SkillRow {
  name: string;
  level: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillRow[];
}

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: "V18+" },
      { name: "TypeScript", level: "V5.0" },
      { name: "Tailwind CSS", level: "ADVANCED" },
      { name: "Framer Motion", level: "MOTION" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: "RUNTIME" },
      { name: "Python / FastAPI", level: "V3.11" },
      { name: "PostgreSQL", level: "SQL" },
      { name: "Redis", level: "CASHING" },
    ],
  },
  {
    title: "AI Engineering",
    skills: [
      { name: "PyTorch", level: "ML" },
      { name: "TensorFlow", level: "DEEP LEARNING" },
      { name: "OpenAI / LLMs", level: "GPT-4" },
      { name: "LangChain", level: "AGENTIC" },
    ],
  },
];

function SkillCategoryBlock({ title, skills }: SkillCategory) {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
      <div className="border-l-2 border-primary pl-3 sm:pl-[18px]">
        <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-primary sm:tracking-[3.6px] sm:text-xs">
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-4 sm:gap-6">
        {skills.map(({ name, level }) => (
          <div
            key={name}
            className="flex items-center justify-between gap-2 px-2 sm:px-4"
          >
            <span className="text-base font-medium leading-6 text-white sm:text-lg sm:leading-7">
              {name}
            </span>
            <span className="shrink-0 text-[9px] font-bold text-muted-darker sm:text-[10px]">
              {level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechnicalEcosystem() {
  return (
    <Section className="w-full pl-20 pr-20 py-6 sm:py-8 md:py-12">
      <Container maxWidth="2xl" className="flex flex-col gap-4 sm:gap-6 md:gap-8">
        <SectionHeading
          title="Technical Ecosystem"
          subtitle="Expertise across the modern development stack."
          centered
        />
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-x-8 md:gap-y-8">
          {categories.map((cat) => (
            <SkillCategoryBlock key={cat.title} {...cat} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
