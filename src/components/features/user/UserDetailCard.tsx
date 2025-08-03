"use client";

import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Hash,
  Globe,
  TrendingUp,
  Clock,
  FileText,
} from "lucide-react";
import { UserData } from "@/core/types/user.types";
import { format } from "date-fns";

interface UserDetailCardProps {
  user: UserData;
}

export default function UserDetailCard({ user }: UserDetailCardProps) {
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "MMM dd, yyyy 'at' HH:mm");
  };

  const infoItems = [
    {
      icon: Mail,
      label: "Email",
      value: user.email,
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: user.phone || "Not provided",
      copyable: !!user.phone,
    },
    {
      icon: MapPin,
      label: "Location",
      value:
        [user.city, user.country].filter(Boolean).join(", ") || "Not provided",
      copyable: false,
    },
    {
      icon: Hash,
      label: "Postal Code",
      value: user.postalCode || "Not provided",
      copyable: false,
    },
    {
      icon: Globe,
      label: "Language",
      value: user.language || "Not specified",
      copyable: false,
    },
    {
      icon: TrendingUp,
      label: "Trade Method",
      value: user.tradeMethod || "Not specified",
      copyable: false,
    },
    {
      icon: Clock,
      label: "Timeframe",
      value: user.timeframe || "Not specified",
      copyable: false,
    },
    {
      icon: FileText,
      label: "Trade Level",
      value: user.tradeLevel || "Not specified",
      copyable: false,
    },
    {
      icon: Hash,
      label: "Tax ID",
      value: user.taxId || "Not provided",
      copyable: false,
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Personal Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {infoItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center gap-2">
                <Icon size={16} className="text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.label}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-900 dark:text-white break-all">
                  {item.value}
                </p>
                {item.copyable && item.value !== "Not provided" && (
                  <button
                    onClick={() => navigator.clipboard.writeText(item.value)}
                    className="text-blue-600 hover:text-blue-700 text-xs"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Created At
              </span>
            </div>
            <p className="text-sm text-gray-900 dark:text-white">
              {formatDate(user.createdAt)}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Last Updated
              </span>
            </div>
            <p className="text-sm text-gray-900 dark:text-white">
              {formatDate(user.updatedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
