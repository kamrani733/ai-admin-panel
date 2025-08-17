"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlan } from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import {
  CreatePlanData,
  PlanMutationCallbacks,
  Plan,
} from "@/core/types/plan.type";

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

const isApiError = (error: unknown): error is ApiError => {
  return (
    error !== null &&
    typeof error === "object" &&
    "response" in error &&
    error.response !== null &&
    typeof error.response === "object" &&
    "data" in error.response &&
    error.response.data !== null &&
    typeof error.response.data === "object" &&
    "message" in error.response.data &&
    typeof error.response.data.message === "string"
  );
};

export function useCreatePlan() {
  const queryClient = useQueryClient();

  const { mutate: createPlanMutation, isPending } = useMutation<
    Plan,
    unknown,
    CreatePlanData
  >({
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
    callbacks?: PlanMutationCallbacks<Plan, unknown, CreatePlanData>
  ) => {
    const planCreatePromise = new Promise<Plan>((resolve, reject) => {
      createPlanMutation(data, {
        onSuccess: (result: Plan) => {
          callbacks?.onSuccess?.(result, data);
          resolve(result);
        },
        onError: (error: unknown) => {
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
      error: (err: unknown) => {
        if (
          isApiError(err) &&
          typeof err.response?.data?.message === "string"
        ) {
          return err.response.data.message;
        }
        return "An unknown error occurred during creation.";
      },
    });

    return planCreatePromise;
  };

  return { mutate, isPending };
}
