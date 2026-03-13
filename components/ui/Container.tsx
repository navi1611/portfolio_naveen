interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
}

const maxWidthClasses = {
  sm: "max-w-[448px]",
  md: "max-w-[768px]",
  lg: "max-w-[1024px]",
  xl: "max-w-[1280px]",
  "2xl": "max-w-[1280px]",
};

export function Container({
  children,
  maxWidth = "xl",
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-full relative shrink-0 ${maxWidthClasses[maxWidth]} ${className}`}
    >
      {children}
    </div>
  );
}
