import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

interface plan {
  id: string;
  title: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

async function getPlans({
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

  const response = await http.get(ApiRoutes.plan, { params });
  return response.data;
}

async function getplanById(id: string) {
  const response = await http.get(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

async function createplan(data: Omit<plan, "id" | "createdAt" | "updatedAt">) {
  const response = await http.post(ApiRoutes.plan, data);
  return response.data;
}

async function updateplan(id: string, data: Partial<plan>) {
  const response = await http.put(`${ApiRoutes.plan}/${id}`, data);
  return response.data;
}

async function deleteplan(id: string) {
  const response = await http.delete(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

export { getPlans, getplanById, createplan, updateplan, deleteplan };
export type { plan }; 