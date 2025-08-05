import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import {
  UserResponse,
  SingleUserResponse,
  BlockUserResponse,
} from "@/core/types/user.types";

export async function getUsers(params?: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<UserResponse> {
  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.append("page", params.page.toString());
  if (params?.limit) queryParams.append("limit", params.limit.toString());
  if (params?.search) queryParams.append("search", params.search);

  const url = queryParams.toString()
    ? `${ApiRoutes.user}?${queryParams.toString()}`
    : ApiRoutes.user;

  const response = await http.get<UserResponse>(url);

  if (response.data.data?.items) {
    response.data.data.items = response.data.data.items.map((user) => ({
      ...user,
      isBlocked: user.blocked,
    }));
  }

  return response.data;
}

export async function getUserById(id: string): Promise<SingleUserResponse> {
  const response = await http.get<SingleUserResponse>(
    `${ApiRoutes.user}/${id}`
  );

  if (response.data.data) {
    response.data.data = {
      ...response.data.data,
      isBlocked: response.data.data.blocked,
    };
  }

  return response.data;
}

export async function blockUser(id: string): Promise<BlockUserResponse> {
  const response = await http.put<BlockUserResponse>(
    `${ApiRoutes.user}/${id}/block`
  );
  return response.data;
}

export async function unblockUser(id: string): Promise<BlockUserResponse> {
  const response = await http.put<BlockUserResponse>(
    `${ApiRoutes.user}/${id}/unblock`
  );
  return response.data;
}
