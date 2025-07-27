"use client";

import useGetplan from "@/core/services/hook/plan/useGetPlan";
import React from "react";

interface EditplanPageProps {
  params: Promise<{
    planId: string;
  }>;
}

export default function EditplanPage({ params }: EditplanPageProps) {
  const unwrappedParams = React.use(params);
  const { planId } = unwrappedParams;

  const { plan, isLoading } = useGetplan({ planId });

  if (isLoading) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="space-y-6">
          <div className="h-8 w-[200px] bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-full bg-gray-200 rounded animate-pulse" />
          <div className="h-40 w-full bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-[100px] bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          plan not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Edit plan</h1>
    </div>
  );
}
