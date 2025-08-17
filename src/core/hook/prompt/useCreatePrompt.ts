"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";
import { CreatePromptData, PromptMutationCallbacks, Prompt } from "@/core/types/prompt.type";

export function useCreatePrompt() {
  const queryClient = useQueryClient();

  const { mutate: createPromptMutation, isPending } = useMutation<
    Prompt,
    Error,
    CreatePromptData
  >({
    mutationFn: (data: CreatePromptData) => createPrompt(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Prompts"] });
    },
    onError: (err) => {
      console.error("Create Prompt Error:", err);
    },
  });

  const mutate = (
    data: CreatePromptData,
    callbacks?: PromptMutationCallbacks<Prompt, Error, CreatePromptData>
  ) => {
    const promptCreatePromise = new Promise<Prompt>((resolve, reject) => {
      createPromptMutation(data, {
        onSuccess: (result: Prompt) => {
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

    toast.promise(promptCreatePromise, {
      loading: "Creating Prompt...",
      success: "Prompt Created Successfully!",
      error: (err: Error) => err.message || "Failed to create prompt",
    });

    return promptCreatePromise;
  };

  return { mutate, isPending };
}