interface BadgeProps {
  label: string;
  showDot?: boolean;
  className?: string;
}

export function Badge({ label, showDot = true, className = "" }: BadgeProps) {
  return (
    <div
      className={`inline-flex gap-2 items-center px-[13px] py-[5px] rounded-full bg-primary/10 border border-primary/20 ${className}`}
    >
      {showDot && (
        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
      )}
      <span className="text-primary text-[10px] font-bold tracking-[1px] uppercase leading-[15px]">
        {label}
      </span>
    </div>
  );
}
