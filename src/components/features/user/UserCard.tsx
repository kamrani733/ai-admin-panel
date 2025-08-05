"use client";

import React from "react";
import { User, Mail, Calendar, Shield, ShieldOff, Eye } from "lucide-react";
import Button from "@/components/ui/button";
import { UserCardProps } from "@/core/types/user.types";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import UserAvatar from "./components/UserAvatar";
import UserStatusBadge from "./components/UserStatusBadge";
import SignupMethodText from "./components/SignupMethodText";

export default function UserCard({ user, onBlock, onUnblock }: UserCardProps) {
  const router = useRouter();

  const handleViewDetails = () => {
    router.push(`/users/${user.id}`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 space-y-4 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserAvatar firstName={user.firstName} email={user.email} size="md" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {user.firstName} {user.lastName}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              <SignupMethodText method={user.signupMethod} />
            </p>
          </div>
        </div>

        <UserStatusBadge
          isVerified={user.accountVerified}
          isBlocked={user.isBlocked}
        />
      </div>

      <div className="min-h-36 flex flex-col items-start gap-4 mt-6">
        <div className="space-y-2 w-full flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </span>
          </div>
          <p className="text-sm text-gray-900 dark:text-white break-all pl-6">
            {user.email}
          </p>
        </div>

        <div className="space-y-2 w-full flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Joined
            </span>
          </div>
          <p className="text-sm text-gray-900 dark:text-white pl-6">
            {format(new Date(user.createdAt), "MMM dd, yyyy")}
          </p>
        </div>

        {(user.phone || user.country || user.city) && (
          <div className="space-y-2 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <User size={16} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Contact
              </span>
            </div>
            <div className="space-y-1">
              {user.phone && (
                <p className="text-sm text-gray-900 dark:text-white">
                  📞 {user.phone}
                </p>
              )}
              {(user.country || user.city) && (
                <p className="text-sm text-gray-900 dark:text-white">
                  📍 {[user.city, user.country].filter(Boolean).join(", ")}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewDetails}
          className="flex-1"
        >
          <Eye size={16} className="mr-2" />
          View Details
        </Button>

        {user.isBlocked ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onUnblock?.(user)}
            className="text-green-600 hover:text-green-700 border-green-300 hover:border-green-400"
            data-testid={`unblock-user-${user.id}`}
          >
            <Shield size={16} className="mr-2" />
            Unblock
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onBlock?.(user)}
            className="text-red-600 hover:text-red-700 border-red-300 hover:border-red-400"
            data-testid={`block-user-${user.id}`}
          >
            <ShieldOff size={16} className="mr-2" />
            Block
          </Button>
        )}
      </div>
    </div>
  );
}
