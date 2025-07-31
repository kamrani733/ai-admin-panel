"use client";

import React from "react";
import { ArrowLeft, Shield, ShieldOff } from "lucide-react";
import Button from "@/components/ui/button";
import { UserData } from "@/core/types/user.types";
import UserAvatar from "./components/UserAvatar";
import UserStatusBadge from "./components/UserStatusBadge";
import SignupMethodText from "./components/SignupMethodText";

interface UserDetailHeaderProps {
  user: UserData;
  onGoBack: () => void;
  onBlock: () => void;
  onUnblock: () => void;
  isBlocking?: boolean;
  isUnblocking?: boolean;
}

export default function UserDetailHeader({
  user,
  onGoBack,
  onBlock,
  onUnblock,
  isBlocking = false,
  isUnblocking = false,
}: UserDetailHeaderProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={onGoBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back
          </Button>

          <div className="flex items-center gap-4">
            <UserAvatar
              firstName={user.firstName}
              email={user.email}
              size="lg"
            />

            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Signup: <SignupMethodText method={user.signupMethod} />
                </span>
                <UserStatusBadge
                  isVerified={user.accountVerified}
                  isBlocked={user.isBlocked}
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {user.isBlocked ? (
            <Button
              onClick={onUnblock}
              disabled={isUnblocking}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Shield size={16} className="mr-2" />
              {isUnblocking ? "Unblocking..." : "Unblock User"}
            </Button>
          ) : (
            <Button
              onClick={onBlock}
              disabled={isBlocking}
              variant="destructive"
            >
              <ShieldOff size={16} className="mr-2" />
              {isBlocking ? "Blocking..." : "Block User"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
