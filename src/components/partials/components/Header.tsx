"use client";

import React from "react";
import { Menu, X, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { removeAuthToken } from "@/core/utils/cookie.service";

interface HeaderProps {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export default function Header({ isSidebarOpen, onToggleSidebar }: HeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    removeAuthToken();
    router.replace("/auth/login");
  };

  return (
    <header className="bg-white shadow-sm border border-gray-200 rounded-3xl sticky top-8 z-30">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {/* Mobile Menu Button */}
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            >
              {isSidebarOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            <h1 className="text-xl font-semibold text-gray-900 ml-2 lg:ml-0">
              Admin Panel
            </h1>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700 hidden sm:block">
              Welcome, Admin
            </span>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
