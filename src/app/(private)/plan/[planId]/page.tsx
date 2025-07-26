"use client";

import planDetails from "@/features/plan/plan-details";
import React from "react";

interface planDetailsPageProps {
  params: Promise<{
    planId: string;
  }>;
}

export default function planDetailsPage({ params }: planDetailsPageProps) {
  const unwrappedParams = React.use(params);
  const { planId } = unwrappedParams;

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <planDetails planId={planId} />
    </div>
  );
} 