interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 text-muted text-[10px] font-bold tracking-[0.5px] uppercase leading-[15px] ${className}`}
    >
      {children}
    </span>
  );
}
