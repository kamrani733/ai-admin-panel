import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: "default" | "search";
  radius?: "sm" | "md" | "lg" | "xl" | "full";
  onSearchClick?: () => void;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      error,
      variant = "default",
      radius = "md",
      onSearchClick,
      ...props
    },
    ref
  ) => {
    const radiusStyles = {
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      xl: "rounded-xl",
      full: "rounded-full",
    };

    const baseStyles = cn(
      "flex h-10 w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
      radiusStyles[radius],
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors">
            {label}
          </label>
        )}
        <div className="relative">
          {variant === "search" && (
            <button
              type="button"
              onClick={onSearchClick}
              className="absolute inset-y-0 left-0 flex items-center ps-3 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <Search className="h-4 w-4 cursor-pointer" />
            </button>
          )}
          <input
            type={type}
            className={cn(baseStyles, variant === "search" && "ps-10")}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400 transition-colors">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
