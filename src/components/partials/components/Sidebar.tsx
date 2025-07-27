"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Tag,
  User,
  Wallet,
  Calendar,
  Settings,
  HelpCircle,
  LogOut,
  X,
} from "lucide-react";

const sidebarMenuList = [
  {
    id: 1,
    icon: Home,
    name: "Dashboard",
    route: "/dashboard",
  },
  {
    id: 2,
    icon: Users,
    name: "Users List",
    route: "/users",
  },
  {
    id: 3,
    icon: Tag,
    name: "Plans",
    route: "/plans",
  },
  {
    id: 4,
    icon: User,
    name: "Admin List",
    route: "/admin",
  },
  {
    id: 5,
    icon: Wallet,
    name: "Admin Wallet",
    route: "/wallet",
  },
  {
    id: 6,
    icon: Calendar,
    name: "Prompts",
    route: "/prompts",
  },
];

interface SidebarMenuProps {
  onItemClick?: () => void;
}

const SidebarMenu = ({ onItemClick }: SidebarMenuProps) => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col items-start gap-2 rounded-[20px]">
      {sidebarMenuList.map((item) => {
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
                : "text-[#212B36] hover:bg-gray-100"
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
  return (
    <div className="w-[280px] h-full px-4 py-5 flex flex-col items-start justify-between bg-white rounded-3xl overflow-y-auto">
      {/* Mobile Close Button */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-8 lg:justify-start">
          <div className="flex items-center gap-5">
            <Image
              src="/faviconAI.png"
              alt="Brand Icon"
              width={32}
              height={32}
            />
            <p className="text-lg font-medium text-gray-800">Brand name</p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <SidebarMenu onItemClick={onClose} />
      </div>

      <div className="w-full space-y-4">
        <div className="border-t-[1px] border-secondary min-h-16 flex items-end justify-between rounded-2xl pe-4 ps-2">
          <div className="w-fit flex items-center justify-start gap-3">
            <Image
              src="/user.png"
              alt="Admin Image"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span>
              <p className="font-bold text-sm leading-5">Olivia Rhye</p>
              <small className="text-[#475467] font-normal text-sm">Role</small>
            </span>
          </div>
          <LogOut size={24} className="cursor-pointer mb-2" onClick={onClose} />
        </div>
      </div>
    </div>
  );
}
