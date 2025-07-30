"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";

type UseDeletePromptOptions = {
  queryKey: string;
};

export function useDeletePrompt({ queryKey }: UseDeletePromptOptions) {
  const queryClient = useQueryClient();

  const { mutate: deletePromptMutation, isPending } = useMutation<
    void,
    Error,
    string
  >({
    mutationFn: (id: string) => deletePrompt(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (err) => {
      console.error("Delete Prompt Error:", err);
    },
  });

  const mutate = (id: string) => {
    const promptDeletePromise = new Promise<void>((resolve, reject) => {
      deletePromptMutation(id, {
        onSuccess: () => {
          resolve();
        },
        onError: (error: Error) => {
          reject(error);
        },
      });
    });

    toast.promise(promptDeletePromise, {
      loading: "Deleting Prompt...",
      success: "Prompt Deleted Successfully!",
      error: (err: Error) => err.message || "Failed to delete prompt",
    });

    return promptDeletePromise;
  };

  return { mutate, isPending };
}