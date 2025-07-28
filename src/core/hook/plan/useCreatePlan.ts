"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlan } from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import { CreatePlanData, MutationCallbacks, Plan } from "@/core/types/plan.type";

export function useCreatePlan() {
  const queryClient = useQueryClient();

  const { mutate: createPlanMutation, isPending } = useMutation({
    mutationFn: (data: CreatePlanData) => createPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.error("Create Plan error:", err);
    },
  });

  const mutate = (
    data: CreatePlanData, 
    callbacks?: MutationCallbacks<Plan, Error, CreatePlanData>
  ) => {
    const planCreatePromise = new Promise<Plan>((resolve, reject) => {
      createPlanMutation(data, {
        onSuccess: (result: Plan) => {
          callbacks?.onSuccess?.(result, data);
          resolve(result);
        },
        onError: (error: Error) => {
          console.error("Create error in promise:", error);
          callbacks?.onError?.(error, data);
          reject(error);
        },
        onSettled: (result, error) => {
          callbacks?.onSettled?.(result, error, data);
        },
      });
    });

    toast.promise(planCreatePromise, {
      loading: "Creating Plan...",
      success: "Plan Created Successfully!",
      error: (err: Error) => `Creation failed: ${err?.message || "Unknown error"}`,
    });

    return planCreatePromise;
  };

  return { mutate, isPending };
}