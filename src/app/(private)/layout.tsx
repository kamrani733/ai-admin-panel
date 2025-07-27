"use client";

import Sidebar from "@/components/partials/components/Sidebar";
import Header from "@/components/partials/components/Header";
import { ReactNode, useState } from "react";

interface PrivateLayoutProps {
  children: ReactNode;
}

export default function PrivateLayout({ children }: PrivateLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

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
