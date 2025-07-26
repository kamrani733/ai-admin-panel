"use client";
import PlanTable from "@/features/plan/plan-table";
import { Header } from "@/features/plan/header";
import { useState } from "react";

export default function PlanPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <PlanTable searchTerm={searchTerm} />
    </div>
  );
}