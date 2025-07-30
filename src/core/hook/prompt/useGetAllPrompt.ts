"use client";

import { useQuery } from "@tanstack/react-query";
import { getPrompts } from "@/core/services/api/prompt/prompt";
import { PromptsResponse } from "@/core/types/prompt.type";
import { useSearchParams } from "next/navigation";

export default function useGetAllPrompts() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;

  const { data, isLoading, isError, error } = useQuery<PromptsResponse>({
    queryKey: ["Prompts", page, perPage],
    queryFn: () => getPrompts({ page, perPage }),
  });

  return {
    prompts: data?.data || [],
    totalPrompts: data?.data?.length || 0,
    isLoading,
    isError,
    error,
  };
}