"use client";
import React from "react";
import PlanForm from "@/components/features/plan/plan-form";
import useGetPlan from "@/core/hook/plan/useGetplan";
import { Skeleton } from "@/components/ui/skeleton";

interface EditPlanPageProps {
  params: Promise<{
    planid: string; // Match the directory name [planid]
  }>;
}

export default function EditPlanPage({ params }: EditPlanPageProps) {
  const unwrappedParams = React.use(params);
  const { planid } = unwrappedParams; // Extract planid from params
  
  const { plan, isLoading } = useGetPlan({ planId: planid }); // Pass as planId to hook
  
  if (isLoading) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="space-y-6">
          <Skeleton className="h-8 w-[200px]" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-10 w-[100px]" />
        </div>
      </div>
    );
  }
  
  if (!plan) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Plan not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }
  
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Edit Plan</h1>
      <PlanForm
        isEditing
        initialData={plan}
      />
    </div>
  );
}