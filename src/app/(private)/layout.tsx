"use client";

import Sidebar from "@/components/partials/components/Sidebar";
import Header from "@/components/partials/components/Header";
import { ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/core/utils/cookie.service";

interface PrivateLayoutProps {
  children: ReactNode;
}

export default function PrivateLayout({ children }: PrivateLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication on mount
    const checkAuth = () => {
      if (!isAuthenticated()) {
        router.replace("/auth/login");
        return;
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Show loading or nothing while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Fixed Position */}
      <div
        className={`fixed top-8 left-8 bottom-8 z-50 transform transition-transform duration-300 ease-in-out lg:transform-none ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Main Content Area */}
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Spacer for Sidebar on Desktop */}
        <div className="hidden lg:block w-[280px] mr-6 flex-shrink-0"></div>
        
        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header 
            isSidebarOpen={isSidebarOpen} 
            onToggleSidebar={toggleSidebar} 
          />

          {/* Main Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-white rounded-b-3xl overflow-auto mt-4">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
