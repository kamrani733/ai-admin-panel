"use client";

import React from "react";

interface UserAvatarProps {
  firstName?: string;
  email: string;
  size?: "sm" | "md" | "lg";
}

export default function UserAvatar({
  firstName,
  email,
  size = "md",
}: UserAvatarProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-lg",
    lg: "w-16 h-16 text-xl",
  };

  const initial = firstName?.charAt(0) || email?.charAt(0) || "U";

  return (
    <div
      className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold ${sizeClasses[size]}`}
    >
      {initial.toUpperCase()}
    </div>
  );
}
