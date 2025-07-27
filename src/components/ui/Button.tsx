import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "link";
  size?: "sm" | "md" | "lg";
  radius?: "sm" | "md" | "lg" | "xl" | "full";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  radius = "md",
  leftIcon,
  rightIcon,
  loading = false,
  className = "",
  disabled,
  ...props
}) => {
  // Base styles
  const baseStyles = [
    "inline-flex items-center justify-center gap-2",
    "font-medium transition-all duration-200 ease-in-out",
    "focus:outline-none focus:ring-2 focus:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "relative overflow-hidden cursor-pointer",
  ].join(" ");

  // Border radius variants
  const radiusStyles = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-full"
  };

  // Size variants (without border-radius)
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm min-h-8",
    md: "px-4 py-2 text-base min-h-10",
    lg: "px-6 py-3 text-lg min-h-12",
  };

  // Variant styles
  const variantStyles = {
    primary: [
      "bg-primary text-white border border-primary",
      "hover:bg-primary-hover hover:border-primary-hover",
      "active:bg-primary-hover active:scale-[0.98]",
      "focus:ring-primary/50",
      "shadow-primary hover:shadow-primary-hover",
    ].join(" "),

    secondary: [
      "bg-secondary text-foreground border border-secondary-border",
      "hover:bg-secondary-hover hover:border-secondary-border",
      "active:bg-secondary-hover active:scale-[0.98]",
      "focus:ring-secondary/50",
      "shadow-secondary hover:shadow-secondary-hover",
    ].join(" "),

    link: [
      "bg-transparent text-primary border-none",
      "hover:text-primary-hover hover:underline",
      "active:text-primary-hover active:scale-[0.98]",
      "focus:ring-primary/50",
      "underline-offset-4 decoration-2",
      "shadow-none hover:shadow-none",
    ].join(" "),
  };

  // Loading spinner component
  const LoadingSpinner = () => (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );

  // Icon size based on button size
  const iconSize = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <button
      className={cn(
        baseStyles,
        sizeStyles[size],
        radiusStyles[radius],
        variantStyles[variant],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {/* Left Icon - only show when not loading */}
      {!loading && leftIcon && (
        <span className={cn("flex-shrink-0", iconSize[size])}>{leftIcon}</span>
      )}

      {/* Button Text */}
      {children && (
        <span className={loading ? "opacity-0" : "opacity-100"}>
          {children}
        </span>
      )}

      {/* Right Icon - only show when not loading */}
      {!loading && rightIcon && (
        <span className={cn("flex-shrink-0", iconSize[size])}>{rightIcon}</span>
      )}

      {/* Single Loading spinner in center */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      )}
    </button>
  );
};

export default Button;
