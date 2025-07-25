"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePlan } from "@/core/services/api/plans/api";
import { toast } from "sonner";
import { EditPlanParams, MutationCallbacks } from "@/core/types/plans";

export function useEditPlan() {
  const queryClient = useQueryClient();

  const { mutate: EditPlanMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditPlanParams) => updatePlan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.error("Edit Plan error:", err);
    },
  });

  const mutate = (params: EditPlanParams, callbacks?: MutationCallbacks) => {
    const PlanEditPromise = new Promise((resolve, reject) => {
      try {
        EditPlanMutation(params, {
          onSuccess: (result) => {
            if (callbacks?.onSuccess) callbacks.onSuccess(result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Edit error in promise:", error);
            if (callbacks?.onError) callbacks.onError(error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in edit mutation:", error);
        reject(error);
      }
    });

    toast.promise(PlanEditPromise, {
      loading: "Updating Plan...",
      success: "Plan Updated Successfully!",
      error: (err) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return PlanEditPromise;
  };

  return { mutate, isPending };
} 