import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePrompt } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";

interface UseDeletePromptOptions {
  queryKey: string[];
}

export const useDeletePrompt = (
  { queryKey }: UseDeletePromptOptions = { queryKey: ["Prompts"] }
) => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (id: string) => deletePrompt(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      toast.success("Prompt deleted successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete prompt");
    },
  });
};
