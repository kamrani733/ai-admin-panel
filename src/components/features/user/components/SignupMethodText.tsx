"use client";

import React from "react";
import { USER_SIGNUP_METHOD_LABELS } from "@/core/constants/user";

interface SignupMethodTextProps {
  method: number;
}

export default function SignupMethodText({ method }: SignupMethodTextProps) {
  return (
    <span>
      {USER_SIGNUP_METHOD_LABELS[
        method as keyof typeof USER_SIGNUP_METHOD_LABELS
      ] || "Unknown"}
    </span>
  );
}
