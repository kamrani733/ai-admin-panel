import React from "react";
import SideBar from "./sidebar";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <SideBar />
      <div className="flex bg-pimaryBg min-h-screen pl-[218px]">{children}</div>
    </div>
  );
};

export default PrivateLayout;
