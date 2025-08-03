import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { 
  AdminResponse, 
  SingleAdminResponse, 
  CreateAdminRequest, 
  UpdateAdminRequest, 
  DeleteAdminResponse 
} from "@/core/types/admin.types";

export async function getAdmins(): Promise<AdminResponse> {
  const response = await http.get<AdminResponse>(ApiRoutes.admin);
  return response.data;
}

export async function getAdminById(id: string): Promise<SingleAdminResponse> {
  const response = await http.get<SingleAdminResponse>(`${ApiRoutes.admin}/${id}`);
  return response.data;
}

export async function createAdmin(data: CreateAdminRequest): Promise<SingleAdminResponse> {
  const response = await http.post<SingleAdminResponse>(ApiRoutes.admin, data);
  return response.data;
}

export async function updateAdmin(id: string, data: UpdateAdminRequest): Promise<SingleAdminResponse> {
  const response = await http.put<SingleAdminResponse>(`${ApiRoutes.admin}/${id}`, data);
  return response.data;
}

export async function deleteAdmin(id: string): Promise<DeleteAdminResponse> {
  const response = await http.delete<DeleteAdminResponse>(`${ApiRoutes.admin}/${id}`);
  return response.data;
}