"use client";

import { ReactNode } from "react";
import { Sun, Moon } from "lucide-react";
import { useThemeHandler } from "@/core/hook/useThemeHandler";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  const { theme, toggleTheme, mounted } = useThemeHandler();

  return (
    <div className="min-h-screen bg-background dark:bg-background transition-colors relative">
      {/* Theme Toggle Button - Fixed Position */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer shadow-lg"
          title={mounted ? (theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode") : "Toggle Theme"}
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
      
      {/* Main Content */}
      {children}
    </div>
  );
}