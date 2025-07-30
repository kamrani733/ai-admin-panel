"use client";

import PlanDetails from "@/components/features/plan/plan-details";
import React from "react";

interface PlanDetailsPageProps {
  params: Promise<{
    planId: string;
  }>;
}

export default function PlanDetailsPage({ params }: PlanDetailsPageProps) {
  const unwrappedParams = React.use(params);
  const { planId } = unwrappedParams;

  return <PlanDetails planId={planId} />;
}
