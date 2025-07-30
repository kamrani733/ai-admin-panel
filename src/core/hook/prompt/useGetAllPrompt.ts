import { useQuery } from "@tanstack/react-query";
import { getPrompts } from "@/core/services/api/prompt/prompt";
import { Prompt } from "@/core/types/prompt.type";
import { useSearchParams } from "next/navigation";

interface ApiResponse {
  success: boolean;
  data: Prompt[];
  message: string;
  code: number;
  total?: number;
}

export default function useGetAllPrompts() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;

  const { data, isLoading, isError, error } = useQuery<ApiResponse>({
    queryKey: ["Prompts", page, perPage],
    queryFn: () => getPrompts({ page, perPage }),
  });

  console.log("API response:", { data, error });

  return {
    Prompts: data?.data || [],
    totalPrompt: data?.total || data?.data?.length || 0,
    isLoading,
    isError,
    error,
  };
}
