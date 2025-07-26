import { useQuery } from "@tanstack/react-query";
import { getPlans } from "../../api/plan/plans";
import { plan } from "@/core/types/plan";

export default function useGetAllPlans() {
  const { data, isLoading, isError, error } = useQuery<plan[]>({
    queryKey: ["plans"],
    queryFn: () => getPlans({}),
  });

  const plans = data || [];
  const totalplans = plans.length;

  return { plans, totalplans, isLoading, isError, error };
} 