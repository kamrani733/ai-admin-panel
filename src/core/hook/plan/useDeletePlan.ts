"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePlan } from "@/core/services/api/plan/plans";

export function useDeletePlan(p0: { queryKey: string; }) {
  const queryClient = useQueryClient();

  const { mutate: DeletePlanMutation, isPending } = useMutation({
    mutationFn: (id: string) => deletePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: string) => {
    const PlanDeletePromise = new Promise((resolve, reject) => {
      DeletePlanMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(PlanDeletePromise, {
      loading: "Deleting Plan",
      success: () => "Plan Deleted Successfully",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 