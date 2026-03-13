interface SectionProps {
  children: React.ReactNode;
  className?: string;
  /** Background: default (background), black, or with gradient */
  variant?: "default" | "black";
}

export function Section({
  children,
  className = "",
  variant = "default",
}: SectionProps) {
  const bg = variant === "black" ? "bg-black" : "bg-background";
  return (
    <section className={`flex flex-col items-start w-full shrink-0 ${bg} ${className}`}>
      {children}
    </section>
  );
}
