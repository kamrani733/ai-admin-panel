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
  console.log("Fetching plan with ID:", planId);
  const { data, isLoading, isError, error } = useQuery<ApiResponse>({
    queryKey: ["plan", planId],
    queryFn: () => getPlanById(planId),
    enabled: !!planId && planId.trim() !== "",
  });

  console.log("API response:", { data, error });

  return {
    plan: data?.data,
    isLoading,
    isError,
    error,
    data,
  };
}
