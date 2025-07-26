"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  User,
} from "lucide-react";
import { sidebarMenuList } from "@/core/constants";
import { Settings, Headset, LogOut } from "lucide-react";

const SidebarMenu = () => {
  return (
    <div className="flex flex-col items-start gap-2 rounded-[20px]">
      {sidebarMenuList.map((item) => (
        <Link
          key={item.id}
          href={item.route}
          className="w-[257px] h-12 flex items-center gap-3 px-4 text-[#212B36] hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
        >
          {React.createElement(item.icon)}
          <p className="font-medium text-base leading-6 text-[#212B36]">
            {item.title}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default function SideBar() {
  return (
    <div className="w-[280px] h-full px-4 py-5 flex flex-col items-start justify-between bg-white">
      <div className="w-full flex flex-col items-start gap-8">
        <div className="w-full flex items-center justify-start gap-5">
          <User />
          <p className="text-lg font-semibold text-gray-800">Brand name</p>
        </div>
        <SidebarMenu />
      </div>
      <div className="w-full space-y-4">
        <ul>
          <li className="flex items-center gap-3 px-4 py-3 hover:bg-secondary-hover rounded-lg cursor-pointer transition-colors w-full">
            <Settings />
            <p className="font-medium text-base leading-6 text-foreground">
              Setting
            </p>
          </li>
          <li className="flex items-center gap-3 px-4 py-3 hover:bg-secondary-hover rounded-lg cursor-pointer transition-colors w-full">
            <Headset />
            <p className="font-medium text-base leading-6 text-foreground">
              Technical Support
            </p>
          </li>
        </ul>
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
          <LogOut />
        </div>
      </div>
    </div>
  );
}
