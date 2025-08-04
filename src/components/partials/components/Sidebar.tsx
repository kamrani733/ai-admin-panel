"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LogOut, X } from "lucide-react";
import {
  SIDEBAR_MENU_LIST,
  APP_CONFIG,
  DEFAULT_USER_INFO,
} from "@/core/constants";
import { useLogout } from "@/core/hook/auth/useLogout";
import { getSuperAdmin } from "@/core/utils/cookie.service";

interface SidebarMenuProps {
  onItemClick?: () => void;
}

const SidebarMenu = ({ onItemClick }: SidebarMenuProps) => {
  const pathname = usePathname();
  const isSuperAdmin = getSuperAdmin();

  const filteredMenuItems = SIDEBAR_MENU_LIST.filter(item => {
    if (item.requireSuperAdmin) {
      return isSuperAdmin;
    }
    return true;
  });

  return (
    <div className="flex flex-col items-start gap-2 rounded-[20px]">
      {filteredMenuItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = pathname === item.route;

        return (
          <Link
            key={item.id}
            href={item.route}
            onClick={onItemClick}
            className={`w-full h-12 flex items-center gap-3 px-4 rounded-lg cursor-pointer transition-colors ${
              isActive
                ? "bg-primary text-white"
                : "text-[#212B36] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <IconComponent size={24} />
            <p className="font-medium text-base leading-6">{item.name}</p>
          </Link>
        );
      })}
    </div>
  );
};

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const { logout, isPending } = useLogout();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="w-[280px] h-full px-4 py-5 flex flex-col items-start justify-between bg-white dark:bg-gray-800 rounded-3xl overflow-y-auto transition-colors">
      <div className="w-full">
        <div className="flex items-center justify-between mb-8 lg:justify-start">
          <div className="flex items-center gap-5">
            <Image
              src={APP_CONFIG.BRAND_ICON}
              alt="Brand Icon"
              width={32}
              height={32}
            />
            <p className="text-lg font-medium text-gray-800 dark:text-white transition-colors">
              {APP_CONFIG.BRAND_NAME}
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <SidebarMenu onItemClick={onClose} />
      </div>

      <div className="w-full space-y-4">
        <div className="border-t-[1px] border-secondary dark:border-gray-600 min-h-16 flex items-end justify-between rounded-2xl pe-4 ps-2 transition-colors">
          <div className="w-fit flex items-center justify-start gap-3">
            <Image
              src={DEFAULT_USER_INFO.AVATAR}
              alt="Admin Image"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-800 dark:text-white transition-colors">
                {DEFAULT_USER_INFO.NAME}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors">
                {DEFAULT_USER_INFO.EMAIL}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
