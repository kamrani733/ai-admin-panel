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
      queryClient.setQueryData([USER_QUERY_KEY], (oldData: any) => {
        if (oldData?.data?.items) {
          return {
            ...oldData,
            data: {
              ...oldData.data,
              items: oldData.data.items.map((user: any) =>
                user.id === userId
                  ? { ...user, blocked: true, isBlocked: true }
                  : user
              ),
            },
          };
        }
        return oldData;
      });

      queryClient.setQueryData([USER_QUERY_KEY, userId], (oldData: any) => {
        if (oldData?.data) {
          return {
            ...oldData,
            data: { ...oldData.data, blocked: true, isBlocked: true },
          };
        }
        return oldData;
      });

      queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY] });
      toast.success("User blocked successfully!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to block user");
    },
  });
}

export function useUnblockUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unblockUser,
    onSuccess: (data, userId) => {
      queryClient.setQueryData([USER_QUERY_KEY], (oldData: any) => {
        if (oldData?.data?.items) {
          return {
            ...oldData,
            data: {
              ...oldData.data,
              items: oldData.data.items.map((user: any) =>
                user.id === userId
                  ? { ...user, blocked: false, isBlocked: false }
                  : user
              ),
            },
          };
        }
        return oldData;
      });

      queryClient.setQueryData([USER_QUERY_KEY, userId], (oldData: any) => {
        if (oldData?.data) {
          return {
            ...oldData,
            data: { ...oldData.data, blocked: false, isBlocked: false },
          };
        }
        return oldData;
      });

      queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY] });
      toast.success("User unblocked successfully!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to unblock user");
    },
  });
}
