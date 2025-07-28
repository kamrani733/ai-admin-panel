"use client";

import PlanForm from "@/features/plan/plan-form";
import React from "react";

export default function CreatePlanPage() {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Create New Policy</h1>
      <PlanForm />
    </div>
  );
} 