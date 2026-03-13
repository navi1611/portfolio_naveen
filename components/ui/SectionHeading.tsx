interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  showAccentLine?: boolean;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  showAccentLine = true,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 items-start w-full ${
        centered ? "items-center text-center" : ""
      } ${className}`}
    >
      <div className={`flex flex-col gap-4 w-full ${centered ? "items-center" : "items-start"}`}>
        <h2 className="text-2xl font-bold text-white w-full sm:text-3xl md:text-section">{title}</h2>
        {showAccentLine && !centered && (
          <div className="bg-primary h-1 w-20 shrink-0" aria-hidden />
        )}
      </div>
      {subtitle && (
        <p
          className={`text-muted-dark text-base font-light leading-6 ${
            centered ? "text-center" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
