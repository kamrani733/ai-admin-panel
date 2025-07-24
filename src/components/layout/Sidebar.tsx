"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const sidebarMenuList = [
  {
    id: 1,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.02 2.83999L3.63 7.03999C2.73 7.73999 2 9.22999 2 10.36V17.77C2 20.09 3.89 21.99 6.21 21.99H17.79C20.11 21.99 22 20.09 22 17.78V10.5C22 9.28999 21.19 7.73999 20.2 7.04999L14.02 2.71999C12.62 1.73999 10.37 1.78999 9.02 2.83999Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 17.99V14.99"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Dashboard",
    route: "/",
  },
  {
    id: 2,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.14 21.62C17.26 21.88 16.22 22 15 22H8.99998C7.77998 22 6.73998 21.88 5.85998 21.62C6.07998 19.02 8.74998 16.97 12 16.97C15.25 16.97 17.92 19.02 18.14 21.62Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.97 12C15.97 14.21 14.21 15.97 12 15.97C9.79 15.97 8.03 14.21 8.03 12C8.03 9.79 9.79 8.03 12 8.03C14.21 8.03 15.97 9.79 15.97 12Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Users List",
    route: "/users",
  },
  {
    id: 3,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.75 2.45C11.44 1.86 12.57 1.86 13.26 2.45L14.85 3.8C15.15 4.06 15.71 4.26 16.11 4.26H17.81C18.87 4.26 19.74 5.13 19.74 6.19V7.89C19.74 8.29 19.94 8.85 20.2 9.15L21.55 10.74C22.14 11.43 22.14 12.56 21.55 13.25L20.2 14.84C19.94 15.14 19.74 15.7 19.74 16.1V17.8C19.74 18.86 18.87 19.73 17.81 19.73H16.11C15.71 19.73 15.15 19.93 14.85 20.19L13.26 21.54C12.57 22.13 11.44 22.13 10.75 21.54L9.16 20.19C8.86 19.93 8.3 19.73 7.9 19.73H6.18C5.12 19.73 4.25 18.86 4.25 17.8V16.09C4.25 15.69 4.05 15.13 3.79 14.83L2.44 13.24C1.86 12.55 1.86 11.42 2.44 10.73L3.79 9.14C4.05 8.84 4.25 8.28 4.25 7.88V6.18C4.25 5.12 5.12 4.25 6.18 4.25H7.9C8.3 4.25 8.86 4.05 9.16 3.79L10.75 2.45Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 15L15 9"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 14.5H14.51"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 9.5H9.51"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Plans",
    route: "/plans",
  },
  {
    id: 4,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Admin List",
    route: "/admin",
  },
  {
    id: 5,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.04 13.55C17.62 13.96 17.38 14.55 17.44 15.18C17.53 16.26 18.52 17.05 19.6 17.05H21.5V18.24C21.5 20.31 19.81 22 17.74 22H6.26C4.19 22 2.5 20.31 2.5 18.24V11.51C2.5 9.44001 4.19 7.75 6.26 7.75H17.74C19.81 7.75 21.5 9.44001 21.5 11.51V12.95H19.48C18.92 12.95 18.41 13.17 18.04 13.55Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2.5 12.4101V7.8401C2.5 6.6501 3.23 5.59006 4.34 5.17006L12.28 2.17006C13.52 1.70006 14.85 2.62009 14.85 3.95009V7.75008"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5588 13.9702V16.0302C22.5588 16.5802 22.1188 17.0302 21.5588 17.0502H19.5988C18.5188 17.0502 17.5288 16.2602 17.4388 15.1802C17.3788 14.5502 17.6188 13.9602 18.0388 13.5502C18.4088 13.1702 18.9188 12.9502 19.4788 12.9502H21.5588C22.1188 12.9702 22.5588 13.4202 22.5588 13.9702Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 12H14"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Admin Wallet",
    route: "/wallet",
  },
  {
    id: 6,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 2V5"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 2V5"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 9.08997H20.5"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6947 13.7002H15.7037"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6947 16.7002H15.7037"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 13.7002H12.0045"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 16.7002H12.0045"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 13.7002H8.30329"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 16.7002H8.30329"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    name: "Prompts",
    route: "/prompts",
  },
];

const SidebarMenu = () => {
  return (
    <div className="flex flex-col items-start gap-2 rounded-[20px]">
      {sidebarMenuList.map((item) => (
        <Link
          key={item.id}
          href={item.route}
          className="w-[257px] h-12 flex items-center gap-3 px-4 text-[#212B36] hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
        >
          {item.icon}
          {/* Menu text - font-medium, text-base, line-height-6 (24px), color #212B36 */}
          <p className="font-medium text-base leading-6 text-[#212B36]">
            {item.name}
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
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 9.10998V14.88C3 17 3 17 5 18.35L10.5 21.53C11.33 22.01 12.68 22.01 13.5 21.53L19 18.35C21 17 21 17 21 14.89V9.10998C21 6.99998 21 6.99999 19 5.64999L13.5 2.46999C12.68 1.98999 11.33 1.98999 10.5 2.46999L5 5.64999C3 6.99999 3 6.99998 3 9.10998Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-medium text-base leading-6 text-foreground">
              Setting
            </p>
          </li>
          <li className="flex items-center gap-3 px-4 py-3 hover:bg-secondary-hover rounded-lg cursor-pointer transition-colors w-full">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 18.4301H13L8.54999 21.39C7.88999 21.83 7 21.3601 7 20.5601V18.4301C4 18.4301 2 16.4301 2 13.4301V7.42999C2 4.42999 4 2.42999 7 2.42999H17C20 2.42999 22 4.42999 22 7.42999V13.4301C22 16.4301 20 18.4301 17 18.4301Z"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.0001 11.36V11.15C12.0001 10.47 12.4201 10.11 12.8401 9.82001C13.2501 9.54001 13.66 9.18002 13.66 8.52002C13.66 7.60002 12.9201 6.85999 12.0001 6.85999C11.0801 6.85999 10.3401 7.60002 10.3401 8.52002"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.9955 13.75H12.0045"
                stroke="#292D32"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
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
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="cursor-pointer mb-2"
          >
            <path
              d="M8.90002 7.55999C9.21002 3.95999 11.06 2.48999 15.11 2.48999H15.24C19.71 2.48999 21.5 4.27999 21.5 8.74999V15.27C21.5 19.74 19.71 21.53 15.24 21.53H15.11C11.09 21.53 9.24002 20.08 8.91002 16.54"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 12H3.62"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.85 8.65002L2.5 12L5.85 15.35"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
