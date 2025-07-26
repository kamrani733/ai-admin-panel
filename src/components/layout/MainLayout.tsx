"use client";

import React from "react";
import Sidebar from "../partials/private-layout/sidebar";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Fixed on the left */}
      <div className="fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-10">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 ml-[280px] overflow-auto">
        <main className="min-h-full">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
