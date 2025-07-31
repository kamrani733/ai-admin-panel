"use client";

import React from "react";
import { Smartphone, Monitor, Tablet, HelpCircle } from "lucide-react";
import { UserData } from "@/core/types/user.types";
import { USER_DEVICE_TYPES } from "@/core/constants/user";
import DeviceItem from "./components/DeviceItem";

interface UserDevicesCardProps {
  user: UserData;
}

const getDeviceIcon = (deviceType: string) => {
  switch (deviceType?.toLowerCase()) {
    case USER_DEVICE_TYPES.MOBILE:
    case USER_DEVICE_TYPES.PHONE:
      return Smartphone;
    case USER_DEVICE_TYPES.DESKTOP:
    case USER_DEVICE_TYPES.COMPUTER:
      return Monitor;
    case USER_DEVICE_TYPES.TABLET:
      return Tablet;
    default:
      return HelpCircle;
  }
};

export default function UserDevicesCard({ user }: UserDevicesCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Connected Devices
      </h2>

      {user.devices && user.devices.length > 0 ? (
        <div className="space-y-4">
          {user.devices.map((device: any, index: number) => (
            <DeviceItem
              key={index}
              device={device}
              icon={getDeviceIcon(device.type)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Smartphone size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            No devices connected
          </p>
        </div>
      )}
    </div>
  );
}
