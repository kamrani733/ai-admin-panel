import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getWallets,
  getWalletById,
  createWallet,
  updateWallet,
  deleteWallet,
} from "@/core/services/api/wallet/wallet-api";
import { UpdateWalletRequest } from "@/core/types/wallet/wallet.types";

const WALLET_QUERY_KEY = "wallets";

export const useWallets = () => {
  return useQuery({
    queryKey: [WALLET_QUERY_KEY],
    queryFn: getWallets,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useWallet = (id: string) => {
  return useQuery({
    queryKey: [WALLET_QUERY_KEY, id],
    queryFn: () => getWalletById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateWallet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWallet,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [WALLET_QUERY_KEY] });
      toast.success(data.message || "Wallet created successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to create wallet";
      toast.error(message);
    },
  });
};

export const useUpdateWallet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWalletRequest }) =>
      updateWallet(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: [WALLET_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [WALLET_QUERY_KEY, variables.id],
      });
      toast.success(data.message || "Wallet updated successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to update wallet";
      toast.error(message);
    },
  });
};

export const useDeleteWallet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteWallet,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [WALLET_QUERY_KEY] });
      toast.success(data.message || "Wallet deleted successfully!");
    },
    onError: (error: Error) => {
      const message = error.message || "Failed to delete wallet";
      toast.error(message);
    },
  });
};
