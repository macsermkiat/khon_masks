import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-khon-gold text-khon-black hover:bg-khon-gold-bright shadow-lg shadow-khon-gold/20 hover:shadow-khon-gold/40 btn-shimmer",
  secondary:
    "bg-khon-dark-surface text-khon-gold border border-khon-gold/30 hover:bg-khon-gold/10 shadow-lg shadow-black/20 hover:shadow-khon-gold/10",
  outline:
    "border-2 border-khon-gold text-khon-gold hover:bg-khon-gold hover:text-khon-black hover:shadow-[0_0_16px_rgba(212,175,55,0.3)]",
  ghost: "text-khon-gold hover:bg-khon-gold/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3 text-lg",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps, type ButtonVariant, type ButtonSize };
