import { useQuery } from "@tanstack/react-query";
import { getPromptById } from "@/core/services/api/prompt/prompt";
import { Prompt } from "@/core/types/prompt.type";

interface ApiResponse {
  success: boolean;
  data: Prompt;
  message: string;
  code: number;
}

export default function useGetPrompt({ PromptId }: { PromptId: string }) {
  console.log("Fetching Prompt with ID:", PromptId);
  const { data, isLoading, isError, error } = useQuery<ApiResponse>({
    queryKey: ["Prompt", PromptId],
    queryFn: () => getPromptById(PromptId),
  });

  console.log("API response:", { data, error });

  return {
    Prompt: data?.data,
    isLoading,
    isError,
    error,
  };
}