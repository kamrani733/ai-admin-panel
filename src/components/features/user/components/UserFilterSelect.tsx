"use client";

import React from "react";

interface FilterOption {
  value: string;
  label: string;
}

interface UserFilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
}

export default function UserFilterSelect({
  value,
  onChange,
  options,
}: UserFilterSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
