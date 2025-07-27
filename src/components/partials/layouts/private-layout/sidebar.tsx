import React from "react";
import Image from "next/image";

const Brand = () => {
  return (
    <div className="w-full ml-8 flex items-center justify-start gap-5">
      <Image src={"/faviconAI.png"} width={30} height={30} alt="" />
      <p className="text-lg font-semibold text-gray-800">Brand name</p>
    </div>
  );
};

const SideBar = () => {
  return (
    <div className="h-screen w-[250px] rounded-lg m-5 bg-white dark:bg-DarkBg1 fixed flex flex-col items-start pt-8">
      <Brand />
    </div>
  );
};

export default SideBar;
