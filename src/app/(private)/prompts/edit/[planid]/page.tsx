"use client";
import React from "react";
import PromptForm from "@/components/features/prompt/prompt-form";
import useGetPrompt from "@/core/hook/prompt/useGetPrompt";
import { Skeleton } from "@/components/ui/skeleton";

interface EditPromptPageProps {
  params: Promise<{
    Promptid: string;
  }>;
}

export default function EditPromptPage({ params }: EditPromptPageProps) {
  const unwrappedParams = React.use(params);
  const { Promptid } = unwrappedParams;

  const { Prompt, isLoading } = useGetPrompt({ PromptId: Promptid });

  if (isLoading) {
    return (
      <div>
        <div className="space-y-6">
          <Skeleton className="h-8 w-[200px]" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-10 w-[100px]" />
        </div>
      </div>
    );
  }

  if (!Prompt) {
    return (
      <div>
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Prompt not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return <PromptForm isEditing initialData={Prompt} />;
}
