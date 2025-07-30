"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";
import {
  CreatePromptData,
  MutationCallbacks,
  Prompt,
} from "@/core/types/prompt.type";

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

export function useCreatePrompt() {
  const queryClient = useQueryClient();

  const { mutate: createPromptMutation, isPending } = useMutation<
    Prompt,
    unknown,
    CreatePromptData
  >({
    mutationFn: (data: CreatePromptData) => createPrompt(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Prompts"] });
    },
    onError: (err) => {
      console.error("Detailed Create Prompt API Error:", err);
    },
  });

  const mutate = (
    data: CreatePromptData,
    callbacks?: MutationCallbacks<Prompt, unknown, CreatePromptData>
  ) => {
    const PromptCreatePromise = new Promise<Prompt>((resolve, reject) => {
      createPromptMutation(data, {
        onSuccess: (result: Prompt) => {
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

    toast.promise(PromptCreatePromise, {
      loading: "Creating Prompt...",
      success: "Prompt Created Successfully!",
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

    return PromptCreatePromise;
  };

  return { mutate, isPending };
}
