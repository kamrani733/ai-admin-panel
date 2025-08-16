import { useQuery } from "@tanstack/react-query";
import { getPlanById } from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";

interface ApiResponse {
  success: boolean;
  data: Plan;
  message: string;
  code: number;
}

export default function useGetPlan({ planId }: { planId: string }) {
  const { data, isLoading, isError, error } = useQuery<ApiResponse>({
    queryKey: ["plan", planId],
    queryFn: () => getPlanById(planId),
    enabled: !!planId && planId.trim() !== "",
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });

  return {
    plan: data?.data,
    isLoading,
    isError,
    error,
  };
}
