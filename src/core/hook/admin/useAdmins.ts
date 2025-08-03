import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "@/core/services/api/admin/admin-api";
import { UpdateAdminRequest } from "@/core/types/admin.types";

const ADMIN_QUERY_KEY = "admins";

export const useAdmins = () => {
  return useQuery({
    queryKey: [ADMIN_QUERY_KEY],
    queryFn: getAdmins,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAdmin = (id: string) => {
  return useQuery({
    queryKey: [ADMIN_QUERY_KEY, id],
    queryFn: () => getAdminById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAdmin,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [ADMIN_QUERY_KEY] });
      toast.success(data.message || "Admin created successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to create admin";
      toast.error(message);
    },
  });
};

export const useUpdateAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAdminRequest }) =>
      updateAdmin(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [ADMIN_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [ADMIN_QUERY_KEY, variables.id],
      });
      toast.success(data.message || "Admin updated successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to update admin";
      toast.error(message);
    },
  });
};

export const useDeleteAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAdmin,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [ADMIN_QUERY_KEY] });
      toast.success(data.message || "Admin deleted successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to delete admin";
      toast.error(message);
    },
  });
};