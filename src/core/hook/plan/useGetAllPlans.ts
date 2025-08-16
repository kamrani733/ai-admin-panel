import { useQuery } from "@tanstack/react-query";
import { getPlans } from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";
import { useSearchParams } from "next/navigation";

interface ApiResponse {
  success: boolean;
  data: Plan[];
  message: string;
  code: number;
  total?: number;
}

export default function useGetAllPlans() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;

  const { data, isLoading, isError, error, refetch } = useQuery<ApiResponse>({
    queryKey: ["plans", page, perPage],
    queryFn: () => getPlans({ page, perPage }),
  });

  console.log("API response:", { data, error });

  return {
    plans: data?.data || [],
    totalPlan: data?.total || data?.data?.length || 0,
    isLoading,
    isError,
    error,
    refetch,
  };
}