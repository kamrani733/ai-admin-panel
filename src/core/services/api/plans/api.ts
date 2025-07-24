import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

interface Plan {
  id: string;
  question: string;
  answer: string;
  keyword: string;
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

async function getPlanById(id: string) {
  const response = await http.get(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

async function createPlan(data: Omit<Plan, "id">) {
  const response = await http.post(ApiRoutes.plan, data);
  return response.data;
}

async function updatePlan(id: string, data: Partial<Plan>) {
  const response = await http.put(`${ApiRoutes.plan}/${id}`, data);
  return response.data;
}

async function deletePlan(id: string) {
  const response = await http.delete(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

export { getPlans, getPlanById, createPlan, updatePlan, deletePlan };
export type { Plan }; 