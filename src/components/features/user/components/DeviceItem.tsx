"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface DeviceItemProps {
  device: {
    name?: string;
    type?: string;
    lastSeen?: string;
    isActive?: boolean;
  };
  icon: LucideIcon;
}

export default function DeviceItem({ device, icon: Icon }: DeviceItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
      <Icon size={20} className="text-gray-400" />
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-white">
          {device.name || device.type || "Unknown Device"}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {device.lastSeen ? `Last seen: ${device.lastSeen}` : "Active"}
        </p>
      </div>
      <div
        className={`w-2 h-2 rounded-full ${
          device.isActive ? "bg-green-500" : "bg-gray-400"
        }`}
      ></div>
    </div>
  );
}
