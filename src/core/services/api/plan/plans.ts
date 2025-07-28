import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { Plan } from "@/core/types/plan.type";
 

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
  console.log(`${ApiRoutes.plan}/${id}` ,'This is `${ApiRoutes.plan}/${id}`')
  const response = await http.get(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

async function createplan(data: Omit<Plan, "id" | "createdAt" | "updatedAt">) {
  const response = await http.post(ApiRoutes.plan, data);
  return response.data;
}

async function updateplan(id: string, data: Partial<Plan>) {
  const response = await http.put(`${ApiRoutes.plan}/${id}`, data);
  return response.data;
}

async function deleteplan(id: string) {
  const response = await http.delete(`${ApiRoutes.plan}/${id}`);
  return response.data;
}

export { getPlans, getPlanById, createplan, updateplan, deleteplan };