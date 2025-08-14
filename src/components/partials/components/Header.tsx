"use client";

import React, { useState } from "react";
import { Menu, X, Sun, Moon, Bell } from "lucide-react";
import { useThemeHandler } from "@/core/hook/useThemeHandler";
import Breadcrumb from "@/components/ui/breadcrumb";
import Input from "@/components/ui/input";
import { useBreadcrumb } from "@/core/hook/useBreadcrumb";
import { UI_TEXT, DEFAULT_ROUTES } from "@/core/constants";

interface HeaderProps {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export default function Header({
  isSidebarOpen,
  onToggleSidebar,
}: HeaderProps) {
  const breadcrumbItems = useBreadcrumb();
  const [searchValue, setSearchValue] = useState("");
  const { theme, toggleTheme, mounted } = useThemeHandler();

  const handleSearch = () => {
    if (searchValue.trim()) {
      console.log("Search for : ", searchValue);
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleNotificationClick = () => {
    console.log("Notifications clicked");
  };

  return (
    <header className="bg-white dark:bg-gray-800 rounded-3xl sticky top-8 z-30 transition-colors">
      <div className="px-4 sm:px-4 flex items-center justify-between">
        <div className="flex justify-between items-center h-16 flex-1">
          <div className="block items-center w-fit md:hidden">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary transition-colors"
            >
              {isSidebarOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* <div className="ml-2 lg:ml-0">
              <Breadcrumb
                items={breadcrumbItems}
                homeHref={DEFAULT_ROUTES.HOME}
                size="md"
              />
            </div> */}
          </div>

          <div className="flex-1 max-w-md hidden md:block">
            <Input
              variant="search"
              radius="full"
              placeholder={UI_TEXT.SEARCH_PLACEHOLDER}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onSearchClick={handleSearch}
              onKeyPress={handleSearchKeyPress}
            />
          </div>
        </div>
        <div className="flex items-center space-x-3 ps-4 ">
          {/* border-s-4 border-secondary-hover dark:border-gray-600 */}
          {/* Notifications */}
          <button
            onClick={handleNotificationClick}
            className="w-12 h-12 rounded-full border border-[#EBEBEB] dark:border-gray-600 bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200 relative cursor-pointer"
            title={UI_TEXT.NOTIFICATIONS}
          >
            <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            {/* Notification Badge */}
            <span className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="w-12 h-12 rounded-full border border-[#EBEBEB] dark:border-gray-600 bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200 cursor-pointer"
            title={
              mounted
                ? theme === "dark"
                  ? UI_TEXT.TOGGLE_THEME_LIGHT
                  : UI_TEXT.TOGGLE_THEME_DARK
                : UI_TEXT.TOGGLE_THEME_DEFAULT
            }
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              )
            ) : (
              <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            )}
          </button>


        </div>
      </div>
    </header>
  );
}
