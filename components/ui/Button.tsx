import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "filter-active" | "filter";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-black hover:bg-white/90 px-6 py-3.5 rounded-full text-[11px] font-bold tracking-[1.2px] uppercase leading-4 min-h-[44px] sm:px-10 sm:py-4 sm:text-[12px]",
  outline:
    "border border-border-light text-white hover:bg-white/5 px-6 py-3.5 rounded-full text-[11px] font-bold tracking-[1.2px] uppercase leading-4 min-h-[44px] sm:px-[41px] sm:py-[17px] sm:text-[12px]",
  ghost:
    "border border-border text-muted hover:bg-white/5 px-4 py-2.5 rounded-full text-[10px] font-bold tracking-[1px] uppercase leading-[15px] min-h-[44px] sm:px-6",
  "filter-active":
    "bg-primary text-black px-4 py-2.5 rounded-full text-[10px] font-bold tracking-[1px] uppercase leading-[15px] min-h-[40px] sm:px-6 sm:py-2",
  filter:
    "border border-border-light text-muted px-4 py-2.5 rounded-full text-[10px] font-bold tracking-[1px] uppercase leading-[15px] min-h-[40px] sm:px-[25px] sm:py-[9px]",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex flex-row items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
