"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePlan } from "@/core/services/api/plan/plans";

type UseDeletePlanOptions = {
  queryKey: string;
};

export function useDeletePlan({ queryKey }: UseDeletePlanOptions) {
  const queryClient = useQueryClient();

  const { mutate: deletePlanMutation, isPending } = useMutation({
    mutationFn: (id: string) => deletePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (err: unknown) => {
      console.error("Delete Plan Error:", err);
    },
  });

  const mutate = (id: string) => {
    const planDeletePromise = new Promise<void>((resolve, reject) => {
      deletePlanMutation(id, {
        onSuccess: (result) => {
          resolve(result);
        },
        onError: (error) => {
          reject(error);
        },
      });
    });

    toast.promise(planDeletePromise, {
      loading: "Deleting Plan...",
      success: "Plan Deleted Successfully!",
      error: (err) => {
        if (err instanceof Error) {
          return `Delete failed: ${err.message}`;
        }
        return "Delete failed: Unknown error";
      },
    });

    return planDeletePromise;
  };

  return { mutate, isPending };
}
