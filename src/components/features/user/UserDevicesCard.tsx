"use client";

import React from "react";
import { Smartphone, Monitor, Tablet, HelpCircle, Wifi, WifiOff } from "lucide-react";
import { UserData } from "@/core/types/user.types";
import DeviceItem from "./components/DeviceItem";

interface UserDevicesCardProps {
  user: UserData;
}

const getDeviceIcon = (deviceName: string, userAgent: string) => {
  const deviceLower = deviceName.toLowerCase();
  const userAgentLower = userAgent.toLowerCase();

  if (deviceLower.includes('mobile') || 
      deviceLower.includes('phone') || 
      userAgentLower.includes('mobile') ||
      userAgentLower.includes('android') ||
      userAgentLower.includes('iphone')) {
    return Smartphone;
  }
  
  if (deviceLower.includes('tablet') || 
      deviceLower.includes('ipad') ||
      userAgentLower.includes('tablet') ||
      userAgentLower.includes('ipad')) {
    return Tablet;
  }
  
  if (deviceLower.includes('windows') || 
      deviceLower.includes('mac') || 
      deviceLower.includes('linux') ||
      deviceLower.includes('chrome') ||
      deviceLower.includes('firefox') ||
      deviceLower.includes('safari') ||
      deviceLower.includes('edge')) {
    return Monitor;
  }
  
  return HelpCircle;
};

function isRecentlyActive(lastActivity: string): boolean {
  const lastActiveDate = new Date(lastActivity);
  const now = new Date();
  const diffInHours = (now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60);
  return diffInHours <= 24;
}

export default function UserDevicesCard({ user }: UserDevicesCardProps) {
  const activeDevices = user.devices?.filter(device => isRecentlyActive(device.lastActivity)) || [];
  const inactiveDevices = user.devices?.filter(device => !isRecentlyActive(device.lastActivity)) || [];
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Connected Devices
        </h2>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-green-600">
            <Wifi size={16} data-testid="wifi-icon" />
            <span>{activeDevices.length} Active</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <WifiOff size={16} data-testid="wifi-off-icon" />
            <span>{inactiveDevices.length} Inactive</span>
          </div>
        </div>
      </div>

      {user.devices && user.devices.length > 0 ? (
        <div className="space-y-6">
          {activeDevices.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-green-600 mb-3 flex items-center gap-2">
                <Wifi size={16} />
                Recently Active (Last 24 hours)
              </h3>
              <div className="space-y-3">
                {activeDevices.map((device) => (
                  <DeviceItem
                    key={device.id}
                    device={device}
                    icon={getDeviceIcon(device.deviceName, device.userAgent)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {inactiveDevices.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3 flex items-center gap-2">
                <WifiOff size={16} />
                Inactive Devices
              </h3>
              <div className="space-y-3">
                {inactiveDevices.map((device) => (
                  <DeviceItem
                    key={device.id}
                    device={device}
                    icon={getDeviceIcon(device.deviceName, device.userAgent)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <Smartphone size={48} className="mx-auto text-gray-400 mb-4" data-testid="smartphone-icon" />
          <p className="text-gray-500 dark:text-gray-400">
            No devices connected
          </p>
        </div>
      )}
    </div>
  );
}
