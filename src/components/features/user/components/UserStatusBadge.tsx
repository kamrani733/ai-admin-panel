"use client";

import React from "react";
import { CheckCircle, XCircle, ShieldOff } from "lucide-react";
import { USER_STATUS_COLORS } from "@/core/constants/user";

interface UserStatusBadgeProps {
  isVerified: boolean;
  isBlocked?: boolean;
  size?: "sm" | "md";
}

export default function UserStatusBadge({
  isVerified,
  isBlocked = false,
  size = "sm",
}: UserStatusBadgeProps) {
  const iconSize = size === "sm" ? 12 : 16;
  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex flex-col gap-1">
      <div
        className={`flex items-center gap-1 px-2 py-1 rounded-full font-medium w-fit ${
          isVerified
            ? `${USER_STATUS_COLORS.VERIFIED.bg} ${USER_STATUS_COLORS.VERIFIED.text}`
            : `${USER_STATUS_COLORS.UNVERIFIED.bg} ${USER_STATUS_COLORS.UNVERIFIED.text}`
        } ${textSize}`}
      >
        {isVerified ? (
          <CheckCircle size={iconSize} />
        ) : (
          <XCircle size={iconSize} />
        )}
        {isVerified ? "Verified" : "Unverified"}
      </div>

      {isBlocked && (
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded-full font-medium w-fit ${USER_STATUS_COLORS.BLOCKED.bg} ${USER_STATUS_COLORS.BLOCKED.text} ${textSize}`}
        >
          <ShieldOff size={iconSize} />
          Blocked
        </div>
      )}
    </div>
  );
}
