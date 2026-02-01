import { type HTMLAttributes, forwardRef } from "react";

type BadgeVariant = "default" | "character" | "status" | "gold";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-khon-dark-surface text-khon-ivory border border-khon-gold/10",
  character: "bg-khon-gold/10 text-khon-gold border border-khon-gold/20",
  status: "bg-khon-green/10 text-khon-green border border-khon-green/20",
  gold: "bg-khon-gold/15 text-khon-gold-bright border border-khon-gold/30",
};

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", className = "", children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge, type BadgeProps, type BadgeVariant };
