"use client";

import React, { useState } from "react";
import planTable from "./plan-table";
import { Header } from "./header";

const planPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">plan List</h1>
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <planTable searchTerm={searchTerm} />
    </div>
  );
};

export default planPage;
