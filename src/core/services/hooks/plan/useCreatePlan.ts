"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlan } from "@/core/services/api/plans/api";
import { toast } from "sonner";
import { CreatePlanData, MutationCallbacks } from "@/core/types/plans";

export function useCreatePlan() {
  const queryClient = useQueryClient();

  const { mutate: CreatePlanMutation, isPending } = useMutation({
    mutationFn: (data: CreatePlanData) => createPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },
    onError: (err) => {
      console.error("Create Plan error:", err);
    },
  });

  const mutate = (data: CreatePlanData, callbacks?: MutationCallbacks) => {
    const PlanCreatePromise = new Promise((resolve, reject) => {
      try {
        CreatePlanMutation(data, {
          onSuccess: (result) => {
            if (callbacks?.onSuccess) callbacks.onSuccess(result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Create error in promise:", error);
            if (callbacks?.onError) callbacks.onError(error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in create mutation:", error);
        reject(error);
      }
    });

    toast.promise(PlanCreatePromise, {
      loading: "Creating Plan...",
      success: "Plan Created Successfully!",
      error: (err) => `Creation failed: ${err?.message || "Unknown error"}`,
    });

    return PlanCreatePromise;
  };

  return { mutate, isPending };
} 