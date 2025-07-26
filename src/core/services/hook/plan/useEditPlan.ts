"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateplan } from "../../api/plan/plans";
import { toast } from "sonner";
import { EditplanParams, MutationCallbacks } from "@/core/types/plan";

export function useEditplan() {
  const queryClient = useQueryClient();

  const { mutate: EditplanMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditplanParams) => updateplan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (err) => {
      console.error("Edit plan error:", err);
    },
  });

  const mutate = (params: EditplanParams, callbacks?: MutationCallbacks) => {
    const planEditPromise = new Promise((resolve, reject) => {
      try {
        EditplanMutation(params, {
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

    toast.promise(planEditPromise, {
      loading: "Updating plan...",
      success: "plan Updated Successfully!",
      error: (err) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return planEditPromise;
  };

  return { mutate, isPending };
} 