import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: "default" | "search";
  radius?: "sm" | "md" | "lg" | "xl" | "full";
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  variant = "default",
  radius = "md",
  className,
  ...props
}) => {
  // Border radius variants
  const radiusStyles = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-full",
  };

  // Base input styles
  const baseStyles = [
    "block w-full border transition-all duration-200",
    "focus:outline-none focus:ring-2",
    error
      ? "border-red-500 focus:ring-red-500"
      : "border-gray-300 focus:ring-primary-hover",
    radiusStyles[radius],
  ].join(" ");

  // Variant specific styles
  const variantStyles = {
    default: "px-3 py-2",
    search: "pl-10 pr-3 py-2",
  };

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Search Icon */}
        {variant === "search" && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
        )}

        {/* Input Field */}
        <input
          {...props}
          className={cn(baseStyles, variantStyles[variant], className)}
        />
      </div>

      {/* Error Message */}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
