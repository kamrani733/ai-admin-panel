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
      ? "bg-[#3366FF] text-white hover:bg-[#2952CC] focus:ring-[#3366FF] shadow-[0px_8px_16px_rgba(51,102,255,0.24)] hover:shadow-[0px_12px_20px_rgba(51,102,255,0.32)] rounded-[300px]"
      : "bg-white text-gray-700 hover:bg-gray-50 focus:ring-gray-300 border border-[#EBEBEB] hover:border-gray-300 rounded-[40px] shadow-sm hover:shadow-md";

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
