"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { sidebarMenuList } from "@/core/constants";
import {
  Settings,
  Headset,
  LogOut,
} from "lucide-react";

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

export default function Sidebar() {
  return (
    <div className="w-[280px] h-full px-4 py-5 flex flex-col items-start justify-between bg-white">
      <div className="w-full flex flex-col items-start gap-8">
        <div className="w-full flex items-center justify-start gap-5">
          <svg
            width="38"
            height="38"
            viewBox="0 0 38 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g filter="url(#filter0_dd_328_5875)">
              <g clipPath="url(#clip0_328_5875)">
                <path
                  d="M19 2C13.7104 2 9.016 4.5824 6.1008 8.5504C5.6656 9.1008 5.2848 9.696 4.9648 10.3296C3.7136 12.608 3 15.2224 3 18C3 26.8224 10.1776 34 19 34C27.8224 34 35 26.8224 35 18C35 9.1776 27.8224 2 19 2ZM17.176 21.936C14.5136 21.936 12.3472 19.7408 12.3472 17.0464C12.3472 14.352 14.5136 12.1568 17.176 12.1568C19.8384 12.1568 22.0048 14.352 22.0048 17.0464C22.0048 19.7408 19.8384 21.936 17.176 21.936ZM17.176 10.72C13.7232 10.72 10.9136 13.5584 10.9136 17.0432C10.9136 20.528 13.7232 23.3664 17.176 23.3664C17.2144 23.3664 17.2528 23.36 17.2912 23.36C16.3056 23.7472 15.2368 23.9584 14.1168 23.9584C9.2432 23.9584 5.2816 19.9488 5.2816 15.0176C5.2816 13.5744 5.624 12.2144 6.2256 11.0048C6.5328 10.4448 6.8752 9.9104 7.2528 9.3984C8.8752 7.3728 11.3488 6.0768 14.12 6.0768C18.8432 6.0768 22.7152 9.8496 22.9456 14.5728C21.992 12.3104 19.7648 10.7168 17.1792 10.7168L17.176 10.72ZM19 32.5664C11.1376 32.5664 4.7152 26.304 4.4464 18.5088C5.8672 22.5184 9.6656 25.3984 14.1168 25.3984C19.7808 25.3984 24.3856 20.7456 24.3856 15.024C24.3856 9.3024 19.7808 4.6464 14.1168 4.6464C13.7648 4.6464 13.416 4.6656 13.0704 4.7008C14.8816 3.8912 16.888 3.4336 19 3.4336C27.032 3.4336 33.5664 9.968 33.5664 18C33.5664 26.032 27.032 32.5664 19 32.5664Z"
                  fill="#212B36"
                />
              </g>
            </g>
            <defs>
              <filter
                id="filter0_dd_328_5875"
                x="0"
                y="0"
                width="38"
                height="38"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="1" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.06 0"
                />
                <feBlend
                  mode="normal"
                  in2="BackgroundImageFix"
                  result="effect1_dropShadow_328_5875"
                />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="1" />
                <feGaussianBlur stdDeviation="1.5" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
                />
                <feBlend
                  mode="normal"
                  in2="effect1_dropShadow_328_5875"
                  result="effect2_dropShadow_328_5875"
                />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="effect2_dropShadow_328_5875"
                  result="shape"
                />
              </filter>
              <clipPath id="clip0_328_5875">
                <rect
                  width="32"
                  height="32"
                  fill="white"
                  transform="translate(3 2)"
                />
              </clipPath>
            </defs>
          </svg>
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
