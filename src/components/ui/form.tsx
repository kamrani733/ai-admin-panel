import React from "react";
import { cn } from "@/lib/utils";

interface FormProps {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
  layout?: "vertical" | "horizontal";
  spacing?: "sm" | "md" | "lg";
}

interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
  layout?: "vertical" | "horizontal";
}

interface FormLabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

interface FormControlProps {
  children: React.ReactNode;
  className?: string;
  error?: boolean;
}

interface FormErrorProps {
  children: React.ReactNode;
  className?: string;
}

interface FormHelperTextProps {
  children: React.ReactNode;
  className?: string;
}

const Form: React.FC<FormProps> = ({
  children,
  onSubmit,
  className,
  layout = "vertical",
  spacing = "md",
}) => {
  const spacingStyles = {
    sm: "space-y-3",
    md: "space-y-4",
    lg: "space-y-6",
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        spacingStyles[spacing],
        layout === "horizontal" && "space-y-0",
        className
      )}
    >
      {children}
    </form>
  );
};

const FormGroup: React.FC<FormGroupProps> = ({
  children,
  className,
  layout = "vertical",
}) => {
  return (
    <div
      className={cn(
        layout === "horizontal"
          ? "flex items-center space-x-4"
          : "space-y-2",
        className
      )}
    >
      {children}
    </div>
  );
};

const FormLabel: React.FC<FormLabelProps> = ({
  children,
  htmlFor,
  required = false,
  className,
  size = "md",
}) => {
  const sizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block font-medium text-gray-700",
        sizeStyles[size],
        className
      )}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
};

const FormControl: React.FC<FormControlProps> = ({
  children,
  className,
  error = false,
}) => {
  return (
    <div
      className={cn(
        "relative",
        error && "[&_input]:border-red-500 [&_textarea]:border-red-500 [&_select]:border-red-500",
        className
      )}
    >
      {children}
    </div>
  );
};

const FormError: React.FC<FormErrorProps> = ({ children, className }) => {
  return (
    <p className={cn("text-sm text-red-500 mt-1", className)}>
      {children}
    </p>
  );
};

const FormHelperText: React.FC<FormHelperTextProps> = ({ children, className }) => {
  return (
    <p className={cn("text-sm text-gray-500 mt-1", className)}>
      {children}
    </p>
  );
};

// Form Actions Component
interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right" | "between";
  spacing?: "sm" | "md" | "lg";
}

const FormActions: React.FC<FormActionsProps> = ({
  children,
  className,
  align = "right",
  spacing = "md",
}) => {
  const alignStyles = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
    between: "justify-between",
  };

  const spacingStyles = {
    sm: "space-x-2",
    md: "space-x-3",
    lg: "space-x-4",
  };

  return (
    <div
      className={cn(
        "flex items-center",
        alignStyles[align],
        spacingStyles[spacing],
        className
      )}
    >
      {children}
    </div>
  );
};

export {
  Form,
  FormGroup,
  FormLabel,
  FormControl,
  FormError,
  FormHelperText,
  FormActions,
};
export default Form;