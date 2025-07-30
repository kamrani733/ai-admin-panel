"use client";

import PromptDetails from "@/components/features/prompt/prompt-details";
import React from "react";

interface PromptDetailsPageProps {
  params: Promise<{
    PromptId: string;
  }>;
}

export default function PromptDetailsPage({ params }: PromptDetailsPageProps) {
  const unwrappedParams = React.use(params);
  const { PromptId } = unwrappedParams;

  return <PromptDetails PromptId={PromptId} />;
}
