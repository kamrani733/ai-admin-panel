import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        {...props}
        className={`mt-1 block w-full rounded-md border ${
          error ? "border-red-500" : "border-gray-300"
        } px-3 py-2 focus:outline-none focus:ring-2 ${
          error ? "focus:ring-red-500" : "focus:ring-primary"
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
