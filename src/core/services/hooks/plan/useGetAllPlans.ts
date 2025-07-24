import { useQuery } from "@tanstack/react-query";
import { getPlans } from "@/core/services/api/plans/api";
import { Plan } from "@/core/types/plans";

export default function useGetAllPlans() {
  const { data, isLoading, isError, error } = useQuery<Plan[]>({
    queryKey: ["Plans"],
    queryFn: () => getPlans({}),
  });

  const Plans = data || [];
  const totalPlans = Plans.length;

  return { Plans, totalPlans, isLoading, isError, error };
} 