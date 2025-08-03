"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";
import {
  EditPromptParams,
  MutationCallbacks,
  Prompt,
  UpdatePromptData,
} from "@/core/types/prompt.type";

export function useEditPrompt() {
  const queryClient = useQueryClient();

  const { mutate: editPromptMutation, isPending } = useMutation<
    Prompt,
    Error,
    EditPromptParams
  >({
    mutationFn: ({ id, data }: EditPromptParams) => updatePrompt(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Prompts"] });
    },
    onError: (err) => {
      console.error("Edit Prompt Error:", err);
    },
  });

  const mutate = (
    params: EditPromptParams,
    callbacks?: MutationCallbacks<Prompt, Error, EditPromptParams>
  ) => {
    const promptEditPromise = new Promise<Prompt>((resolve, reject) => {
      editPromptMutation(params, {
        onSuccess: (result: Prompt) => {
          callbacks?.onSuccess?.(result, params);
          resolve(result);
        },
        onError: (error: Error) => {
          callbacks?.onError?.(error, params);
          reject(error);
        },
        onSettled: (result, error) => {
          callbacks?.onSettled?.(result, error, params);
        },
      });
    });

    toast.promise(promptEditPromise, {
      loading: "Updating Prompt...",
      success: "Prompt Updated Successfully!",
      error: (err: Error) => err.message || "Failed to update prompt",
    });

    return promptEditPromise;
  };

  return { mutate, isPending };
}