"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlan } from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import {
  CreatePlanData,
  MutationCallbacks,
  Plan,
} from "@/core/types/plan.type";

// Helper to check if an error object has the expected API error structure
// This makes the code cleaner and is a good practice for type safety.
const isApiError = (
  error: any
): error is { response: { data: { message: string } } } => {
  return (
    error &&
    typeof error === "object" &&
    "response" in error &&
    error.response &&
    typeof error.response === "object" &&
    "data" in error.response &&
    error.response.data &&
    typeof error.response.data === "object" &&
    "message" in error.response.data
  );
};

export function useCreatePlan() {
  const queryClient = useQueryClient();

  const { mutate: createPlanMutation, isPending } = useMutation({
    mutationFn: (data: CreatePlanData) => createPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Plans"] });
    },

    onError: (err) => {
      console.error("Detailed Create Plan API Error:", err);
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

      error: (err: any) => {
        if (isApiError(err)) {
          return err.response.data.message;
        }

        return "An unknown error occurred during creation.";
      },
    });

    return planCreatePromise;
  };

  return { mutate, isPending };
}
