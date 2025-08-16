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
    const checkAuthWithRetry = (retryCount = 0) => {
      const authenticated = isAuthenticated();
      
      if (authenticated) {
        setIsLoading(false);
        return;
      }
      
      if (retryCount < 3) {
        setTimeout(() => checkAuthWithRetry(retryCount + 1), 500);
      } else {
        router.replace("/auth/login");
      }
    };

    const timer = setTimeout(() => checkAuthWithRetry(), 100);
    
    return () => clearTimeout(timer);
  }, [router]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background dark:bg-background flex items-center justify-center transition-colors">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-foreground dark:text-foreground">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background p-8 transition-colors">
      {/* Mobile Overlay - بهبود سایه و شفافیت */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-all duration-300 ease-in-out"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar - فقط در موبایل با کلیک نمایش داده می‌شود */}
      <div
        className={`fixed top-8 left-8 bottom-8 z-50 transform transition-all duration-300 ease-in-out lg:transform-none ${
          isSidebarOpen
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-0 lg:opacity-100"
        } lg:translate-x-0`}
      >
        <div className="h-full drop-shadow-2xl lg:drop-shadow-none">
          <Sidebar onClose={closeSidebar} />
        </div>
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
          <main className="py-4">
            <div className="transition-colors">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
