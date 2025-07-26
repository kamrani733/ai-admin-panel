import React from "react";
import SideBar from "./sidebar";

const PrivateLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <SideBar />
      <div className="flex bg-pimaryBg dark:bg-DarkBg dark:text-DarkText min-h-screen pl-[218px]">
        {children}
      </div>
      <div className="absolute right-5 top-[35px]">
        {/* <ModeToggle /> */}
      </div>
    </div>
  );
};

export default PrivateLayout;