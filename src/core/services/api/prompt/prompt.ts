import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import {
  Prompt,
  CreatePromptData,
  UpdatePromptData,

  PromptResponse,
  PromptsResponse,
} from "@/core/types/prompt.type";

async function getPrompts({
  page,
  perPage,
}: {
  page?: number;
  perPage?: number;
} = {}): Promise<PromptsResponse> {
  const params = {
    pageNumber: page,
    pageSize: perPage,
  };

  const response = await http.get<PromptsResponse>(ApiRoutes.prompt, {
    params,
  });
  return response.data;
}

async function getPromptById(id: string): Promise<PromptResponse> {
  const response = await http.get<PromptResponse>(`${ApiRoutes.prompt}/${id}`);
  return response.data;
}

async function createPrompt(data: CreatePromptData): Promise<Prompt> {
  const response = await http.post<PromptResponse>(ApiRoutes.prompt, data);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || "Failed to create prompt");
  }

  return response.data.data;
}

async function updatePrompt(
  id: string,
  data: UpdatePromptData
): Promise<Prompt> {
  const response = await http.put<PromptResponse>(
    `${ApiRoutes.prompt}/${id}`,
    data
  );

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || "Failed to update prompt");
  }

  return response.data.data;
}

async function deletePrompt(id: string): Promise<void> {
  const response = await http.delete<{ success: boolean; message: string; code: number }>(
    `${ApiRoutes.prompt}/${id}`
  );

  if (!response.data.success) {
    throw new Error(response.data.message || "Failed to delete prompt");
  }
}

export { getPrompts, getPromptById, createPrompt, updatePrompt, deletePrompt };
