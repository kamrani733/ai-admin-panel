import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getUsers,
  getUserById,
  blockUser,
  unblockUser,
} from "@/core/services/api/user/user-api";

const USER_QUERY_KEY = "users";

export function useUsers(params?: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: [USER_QUERY_KEY, params],
    queryFn: () => getUsers(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: [USER_QUERY_KEY, id],
    queryFn: () => getUserById(id),
    enabled: !!id,
  });
}

export function useBlockUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blockUser,
    onSuccess: (data, userId) => {
      queryClient.setQueryData([USER_QUERY_KEY], (oldData: unknown) => {
        if (oldData && typeof oldData === 'object' && 'data' in oldData) {
          const typedOldData = oldData as { data: { items: unknown[] } };
          if (typedOldData?.data?.items) {
            return {
              ...typedOldData,
              data: {
                ...typedOldData.data,
                items: typedOldData.data.items.map((user: unknown) => {
                  const typedUser = user as { id: string; [key: string]: unknown };
                  return typedUser.id === userId
                    ? { ...typedUser, blocked: true, isBlocked: true }
                    : typedUser;
                }),
              },
            };
          }
        }
        return oldData;
      });

      queryClient.setQueryData([USER_QUERY_KEY, userId], (oldData: unknown) => {
        if (oldData && typeof oldData === 'object' && 'data' in oldData) {
          const typedOldData = oldData as { data: unknown };
          if (typedOldData?.data) {
            return {
              ...typedOldData,
              data: { ...typedOldData.data as object, blocked: true, isBlocked: true },
            };
          }
        }
        return oldData;
      });

      queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY] });
      toast.success("User blocked successfully!");
    },
    onError: (error: unknown) => {
      const errorMessage = error && typeof error === 'object' && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Failed to block user";
      toast.error(errorMessage || "Failed to block user");
    },
  });
}

export function useUnblockUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unblockUser,
    onSuccess: (data, userId) => {
      queryClient.setQueryData([USER_QUERY_KEY], (oldData: unknown) => {
        if (oldData && typeof oldData === 'object' && 'data' in oldData) {
          const typedOldData = oldData as { data: { items: unknown[] } };
          if (typedOldData?.data?.items) {
            return {
              ...typedOldData,
              data: {
                ...typedOldData.data,
                items: typedOldData.data.items.map((user: unknown) => {
                  const typedUser = user as { id: string; [key: string]: unknown };
                  return typedUser.id === userId
                    ? { ...typedUser, blocked: false, isBlocked: false }
                    : typedUser;
                }),
              },
            };
          }
        }
        return oldData;
      });

      queryClient.setQueryData([USER_QUERY_KEY, userId], (oldData: unknown) => {
        if (oldData && typeof oldData === 'object' && 'data' in oldData) {
          const typedOldData = oldData as { data: unknown };
          if (typedOldData?.data) {
            return {
              ...typedOldData,
              data: { ...typedOldData.data as object, blocked: false, isBlocked: false },
            };
          }
        }
        return oldData;
      });

      queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY] });
      toast.success("User unblocked successfully!");
    },
    onError: (error: unknown) => {
      const errorMessage = error && typeof error === 'object' && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Failed to unblock user";
      toast.error(errorMessage || "Failed to unblock user");
    },
  });
}
