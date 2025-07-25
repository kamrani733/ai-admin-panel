import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { Plan, CreatePlanData } from "@/core/types/plans";

async function getPlans() {
  const response = await http.get(`/admin${ApiRoutes.plan}`);
  return response.data;
}

async function getPlanById(id: string) {
  const response = await http.get(`/admin${ApiRoutes.plan}/${id}`);
  return response.data;
}

async function createPlan(data: CreatePlanData) {
  const response = await http.post(`/admin${ApiRoutes.plan}`, data);
  return response.data;
}

async function updatePlan(id: string, data: Partial<CreatePlanData>) {
  const response = await http.put(`/admin${ApiRoutes.plan}/${id}`, data);
  return response.data;
}

async function deletePlan(id: string) {
  const response = await http.delete(`/admin${ApiRoutes.plan}/${id}`);
  return response.data;
}

export { getPlans, getPlanById, createPlan, updatePlan, deletePlan };
export type { Plan };