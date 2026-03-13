interface StatCardProps {
  value: string;
  label: string;
  accent?: boolean;
  className?: string;
}

export function StatCard({
  value,
  label,
  accent = false,
  className = "",
}: StatCardProps) {
  return (
    <div
      className={`flex flex-col gap-1 rounded-2xl bg-surface border border-border shrink-0 w-full p-4 sm:gap-2 sm:p-5 sm:rounded-[24px] md:p-[33px] ${className}`}
    >
      <p
        className={`text-2xl font-bold leading-8 sm:text-3xl sm:leading-9 md:text-[36px] md:leading-10 ${
          accent ? "text-primary" : "text-white"
        }`}
      >
        {value}
      </p>
      <p className="text-muted-dark text-[9px] font-bold tracking-[1px] uppercase leading-[14px] sm:text-[10px] sm:leading-[15px]">
        {label}
      </p>
    </div>
  );
}
