"use client";
import React, { useState } from "react";
import Link from "next/link";
import { NavItems } from "@/core/constants"; 
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathName = usePathname();
  const router = useRouter();
  const [openGroup, setOpenGroup] = useState(""); 

  return (
    <div >
      <div className="flex flex-col items-start gap-8 w-full">
      

        <nav className="flex flex-col w-full gap-2">
          {NavItems.map((group) => (
            <div key={group.title} className="w-full">
              <button
                className={`flex items-center w-full gap-2 px-3 py-2 rounded-lg transition-colors
                  ${openGroup === group.title ? "bg-gray-100" : ""}
                  hover:bg-gray-100`}
                onClick={() =>
                  setOpenGroup((v) => (v === group.title ? "" : group.title))
                }
                aria-expanded={openGroup === group.title}
              >
                {React.createElement(group.icon, { size: 20 })}
                <span className="font-medium text-base text-[#212B36]">
                  {group.title}
                </span>
                <svg
                  width="18"
                  height="18"
                  className={`ml-auto transition-transform duration-200 ${
                    openGroup === group.title ? "rotate-90" : ""
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M7 7l5 5 5-5" stroke="#666" strokeWidth="1.5" fill="none" />
                </svg>
              </button>

              {openGroup === group.title && (
                <div className="flex flex-col ml-8 mt-1 gap-1">
                  {group.children.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className={`block px-2 py-1 rounded-md text-[15px] transition-colors
                        ${
                          pathName === item.href
                            ? "text-primary font-semibold bg-gray-50"
                            : "text-[#212B36] hover:bg-gray-50"
                        }`}
                    >
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

    
    </div>
  );
}
 
