import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { Prompt, CreatePromptData } from "@/core/types/prompt.type";

async function getPrompts({
  page,
  perPage,
}: {
  page?: number;
  perPage?: number;
} = {}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
  };

  const response = await http.get(ApiRoutes.prompt, { params });
  return response.data;
}

async function getPromptById(id: string) {
  console.log(
    `${ApiRoutes.prompt}/${id}`,
    "This is `${ApiRoutes.prompt}/${id}`"
  );
  const response = await http.get(`${ApiRoutes.prompt}/${id}`);
  return response.data;
}

async function createPrompt(data: CreatePromptData): Promise<Prompt> {
  const response = await http.post(ApiRoutes.prompt, data);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || "Failed to create prompt");
  }

  return response.data.data;
}
async function updatePrompt(id: string, data: Partial<Prompt>) {
  const response = await http.put(`${ApiRoutes.prompt}/${id}`, data);
  return response.data;
}

async function deletePrompt(id: string) {
  const response = await http.delete(`${ApiRoutes.prompt}/${id}`);
  return response.data;
}

export { getPrompts, getPromptById, createPrompt, updatePrompt, deletePrompt };
