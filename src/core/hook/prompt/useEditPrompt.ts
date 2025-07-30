"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";
import { EditPromptParams, MutationCallbacks, Prompt } from "@/core/types/prompt.type";

export function useEditPrompt() {
  const queryClient = useQueryClient();

  const { mutate: editPromptMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditPromptParams) => updatePrompt(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Prompts"] });
    },
    onError: (err) => {
      console.error("Edit Prompt error:", err);
    },
  });

  const mutate = (
    params: EditPromptParams, 
    callbacks?: MutationCallbacks<Prompt, Error, EditPromptParams>
  ) => {
    const PromptEditPromise = new Promise<Prompt>((resolve, reject) => {
      editPromptMutation(params, {
        onSuccess: (result: Prompt) => {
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

    toast.promise(PromptEditPromise, {
      loading: "Updating Prompt...",
      success: "Prompt Updated Successfully!",
      error: (err: Error) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return PromptEditPromise;
  };

  return { mutate, isPending };
}