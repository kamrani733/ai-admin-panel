import { useQuery } from "@tanstack/react-query";
import { getplanById } from "../../api/plan/plans";
import { plan } from "@/core/types/plan";

export default function useGetplan({ planId }: { planId: string }) {
  const { data, isLoading, isError, error } = useQuery<plan>({
    queryKey: ["plan", planId],
    queryFn: () => getplanById(planId),
  });

  const plan = data;

  return { plan, isLoading, isError, error };
} 