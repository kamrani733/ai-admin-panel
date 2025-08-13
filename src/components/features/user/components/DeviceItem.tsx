"use client";

import React from "react";
import { LucideIcon, MapPin, Clock, Monitor } from "lucide-react";
import { DeviceData } from "@/core/types/user.types";
import { formatDistanceToNow } from "date-fns";

interface DeviceItemProps {
  device: DeviceData;
  icon: LucideIcon;
}

function parseUserAgent(userAgent: string) {
  const browserMatch = userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera)\/(\d+)/i);
  const osMatch = userAgent.match(/(Windows|Mac OS X|Linux|Android|iOS)/i);
  
  const browser = browserMatch ? `${browserMatch[1]} ${browserMatch[2]}` : 'Unknown Browser';
  const os = osMatch ? osMatch[1].replace('Mac OS X', 'macOS') : 'Unknown OS';
  
  return { browser, os };
}

function isRecentlyActive(lastActivity: string): boolean {
  const lastActiveDate = new Date(lastActivity);
  const now = new Date();
  const diffInHours = (now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60);
  return diffInHours <= 24;
}

export default function DeviceItem({ device, icon: Icon }: DeviceItemProps) {
  const { browser, os } = parseUserAgent(device.userAgent);
  const isActive = isRecentlyActive(device.lastActivity);
  const lastActivityFormatted = formatDistanceToNow(new Date(device.lastActivity), { addSuffix: true });
  
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors" data-testid={`device-item-${device.id}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <Icon size={24} className="text-gray-400" data-testid={`device-icon-${device.id}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-medium text-gray-900 dark:text-white truncate">
              {device.deviceName}
            </h3>
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
              isActive ? "bg-green-500" : "bg-gray-400"
            }`}></div>
          </div>
          
          <div className="space-y-1 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Monitor size={14} />
              <span>{browser} on {os}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span className="truncate">{device.ipAddress}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>Last active {lastActivityFormatted}</span>
            </div>
          </div>
        </div>
      </div>

      <details className="mt-3">
        <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300">
          Technical Details
        </summary>
        <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded text-xs text-gray-600 dark:text-gray-400 break-all">
          <strong>User Agent:</strong> {device.userAgent}
        </div>
      </details>
    </div>
  );
}
