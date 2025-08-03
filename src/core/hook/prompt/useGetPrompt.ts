"use client";

import { useQuery } from "@tanstack/react-query";
import { getPromptById } from "@/core/services/api/prompt/prompt";
import { PromptResponse } from "@/core/types/prompt.type";

export default function useGetPrompt({ promptId }: { promptId: string }) {
  const { data, isLoading, isError, error } = useQuery<PromptResponse>({
    queryKey: ["Prompt", promptId],
    queryFn: () => getPromptById(promptId),
  });

  return {
    prompt: data?.data,
    isLoading,
    isError,
    error,
  };
}