"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteplan } from "../../api/plan/plans";

export function useDeleteplan() {
  const queryClient = useQueryClient();

  const { mutate: DeleteplanMutation, isPending } = useMutation({
    mutationFn: (id: string) => deleteplan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: string) => {
    const planDeletePromise = new Promise((resolve, reject) => {
      DeleteplanMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(planDeletePromise, {
      loading: "Deleting plan",
      success: () => "plan Deleted Successfully",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 