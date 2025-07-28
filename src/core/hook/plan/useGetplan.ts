import { useQuery } from "@tanstack/react-query";
import { getPlanById } from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";

export default function useGetPlan({ planId }: { planId: string }) {
  const { data, isLoading, isError, error } = useQuery<Plan>({
    queryKey: ["plan", planId],
    queryFn: () => getPlanById(planId),
  });

  const plan = data;

  return { plan, isLoading, isError, error };
}
