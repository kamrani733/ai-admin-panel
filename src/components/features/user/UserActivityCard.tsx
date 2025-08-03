"use client";

import React from "react";
import { Activity, Calendar, TrendingUp, DollarSign } from "lucide-react";
import { UserData } from "@/core/types/user.types";
import { format } from "date-fns";

interface UserActivityCardProps {
  user: UserData;
}

export default function UserActivityCard({ user }: UserActivityCardProps) {
  const activityStats = [
    {
      icon: Calendar,
      label: "Account Age",
      value: `${Math.floor(
        (Date.now() - new Date(user.createdAt).getTime()) /
          (1000 * 60 * 60 * 24)
      )} days`,
      color: "text-blue-600",
    },
    {
      icon: TrendingUp,
      label: "Trade Level",
      value: user.tradeLevel || "Beginner",
      color: "text-green-600",
    },
    {
      icon: DollarSign,
      label: "Trade Method",
      value: user.tradeMethod || "Not specified",
      color: "text-purple-600",
    },
    {
      icon: Activity,
      label: "Status",
      value: user.accountVerified ? "Verified" : "Pending",
      color: user.accountVerified ? "text-green-600" : "text-orange-600",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Activity & Stats
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {activityStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon size={16} className={stat.color} />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {stat.label}
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-gray-900 dark:text-white">
          Recent Activity
        </h3>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900 dark:text-white">
                Account created
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {format(new Date(user.createdAt), "MMM dd, yyyy 'at' HH:mm")}
              </p>
            </div>
          </div>

          {user.updatedAt !== user.createdAt && (
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-white">
                  Profile updated
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {format(new Date(user.updatedAt), "MMM dd, yyyy 'at' HH:mm")}
                </p>
              </div>
            </div>
          )}

          {user.accountVerified && (
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-white">
                  Account verified
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Verification completed
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
