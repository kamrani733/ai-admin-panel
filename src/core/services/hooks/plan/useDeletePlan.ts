"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePlan } from "@/core/services/api/plans/api";

export function useDeletePlan() {
  const queryClient = useQueryClient();

  const { mutate: DeletePlanMutation, isPending } = useMutation({
    mutationFn: (id: string) => deletePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.error("Delete Plan error:", err);
    },
  });

  const mutate = (id: string) => {
    const PlanDeletePromise = new Promise((resolve, reject) => {
      try {
        DeletePlanMutation(id, {
          onSuccess: (result) => {
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Delete error in promise:", error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in delete mutation:", error);
        reject(error);
      }
    });

    toast.promise(PlanDeletePromise, {
      loading: "Deleting Plan...",
      success: "Plan Deleted Successfully!",
      error: (err) => `Delete failed: ${err?.message || "Unknown error"}`,
    });

    return PlanDeletePromise;
  };

  return { mutate, isPending };
} 