import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 cursor-pointer font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ease-in-out";

  const variantStyles =
    variant === "primary"
      ? "bg-primary text-white bg-primary-hover focus:ring-primary shadow-primary hover:shadow-primary-hover rounded-pill"
      : "bg-white text-gray-700 hover:bg-gray-50 focus:ring-gray-300 border border-secondary border-secondary-hover rounded-large shadow-secondary shadow-secondary-hover";

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
