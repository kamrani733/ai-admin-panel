"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePlan } from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import { EditPlanParams, PlanMutationCallbacks, Plan } from "@/core/types/plan.type";

export function useEditPlan() {
  const queryClient = useQueryClient();

  const { mutate: editPlanMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditPlanParams) => updatePlan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.error("Edit plan error:", err);
    },
  });

    const mutate = (
    params: EditPlanParams,
    callbacks?: PlanMutationCallbacks<Plan, Error, EditPlanParams>
  ) => {
    const planEditPromise = new Promise<Plan>((resolve, reject) => {
      editPlanMutation(params, {
        onSuccess: (result: Plan) => {
          callbacks?.onSuccess?.(result, params);
          resolve(result);
        },
        onError: (error: Error) => {
          console.error("Edit error in promise:", error);
          callbacks?.onError?.(error, params);
          reject(error);
        },
        onSettled: (result, error) => {
          callbacks?.onSettled?.(result, error, params);
        },
      });
    });

    toast.promise(planEditPromise, {
      loading: "Updating Plan...",
      success: "Plan Updated Successfully!",
      error: (err: Error) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return planEditPromise;
  };

  return { mutate, isPending };
}