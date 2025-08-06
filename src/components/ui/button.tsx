import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "destructive"
    | "outlineDestructive"
    | "default";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variants = {
      primary:
        "bg-primary hover:bg-primary-hover text-white focus:ring-primary",
      secondary:
        "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white focus:ring-gray-500",
      outline:
        "border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white focus:ring-gray-500",
      ghost:
        "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-white focus:ring-gray-500",
      destructive: " bg-red-500 hover:bg-red-600 text-white focus:ring-red-500",
      outlineDestructive:
        "border border-red-500 dark:border-red-600 bg-transparent hover:bg-red-50 dark:hover:bg-red-600 text-red-50 dark:text-red-100 focus:ring-red-500",
      default:
        "bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-gray-500",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 data-testid="loader-icon" className="mr-2 h-4 w-4 animate-spin" />}
        {icon &&
          !loading &&
          React.cloneElement(icon, {
            ...icon.props,
            className: cn("mr-2 h-4 w-4", icon.props.className),
          })}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
