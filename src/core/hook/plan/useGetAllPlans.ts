import { useQuery } from "@tanstack/react-query";
import { getPlans } from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";

export default function useGetAllplans() {
  const { data, isLoading, isError, error } = useQuery<Plan[]>({
    queryKey: ["plans"],
    queryFn: () => getPlans({}),
  });

  const plans = data || [];
  const totalPlan = plans.length;

  return { plans, totalPlan, isLoading, isError, error };
}
