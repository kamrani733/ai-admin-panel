import { useQuery } from "@tanstack/react-query";
import { getPlanById } from "@/core/services/api/plans/api";
import { Plan } from "@/core/types/plans";

export default function useGetPlan({ PlanId }: { PlanId: string }) {
  const { data, isLoading, isError, error } = useQuery<Plan>({
    queryKey: ["Plan", PlanId],
    queryFn: () => getPlanById(PlanId),
  });

  const Plan = data;

  return { Plan, isLoading, isError, error };
} 