"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePrompt } from "@/core/services/api/prompt/prompt";

type UseDeletePromptOptions = {
  queryKey: string;
};

export function useDeletePrompt({ queryKey }: UseDeletePromptOptions) {
  const queryClient = useQueryClient();

  const { mutate: deletePromptMutation, isPending } = useMutation({
    mutationFn: (id: string) => deletePrompt(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (err: unknown) => {
      console.error("Delete Prompt Error:", err);
    },
  });

  const mutate = (id: string) => {
    const PromptDeletePromise = new Promise<void>((resolve, reject) => {
      deletePromptMutation(id, {
        onSuccess: (result) => {
          resolve(result);
        },
        onError: (error) => {
          reject(error);
        },
      });
    });

    toast.promise(PromptDeletePromise, {
      loading: "Deleting Prompt...",
      success: "Prompt Deleted Successfully!",
      error: (err) => {
        if (err instanceof Error) {
          return `Delete failed: ${err.message}`;
        }
        return "Delete failed: Unknown error";
      },
    });

    return PromptDeletePromise;
  };

  return { mutate, isPending };
}
