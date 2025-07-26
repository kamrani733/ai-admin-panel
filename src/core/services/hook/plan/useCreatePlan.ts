"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createplan } from "../../api/plan/plans";
import { toast } from "sonner";
import { CreateplanData, MutationCallbacks } from "@/core/types/plan";

export function useCreateplan() {
  const queryClient = useQueryClient();

  const { mutate: CreateplanMutation, isPending } = useMutation({
    mutationFn: (data: CreateplanData) => createplan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (err) => {
      console.error("Create plan error:", err);
    },
  });

  const mutate = (data: CreateplanData, callbacks?: MutationCallbacks) => {
    const planCreatePromise = new Promise((resolve, reject) => {
      try {
        CreateplanMutation(data, {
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

    toast.promise(planCreatePromise, {
      loading: "Creating plan...",
      success: "plan Created Successfully!",
      error: (err) => `Creation failed: ${err?.message || "Unknown error"}`,
    });

    return planCreatePromise;
  };

  return { mutate, isPending };
} 