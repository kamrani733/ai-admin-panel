import { toast } from "sonner";
import { useDeleteWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";

export const useDeleteWalletConfirm = () => {
  const deleteWalletMutation = useDeleteWallet();

  const confirmDelete = (wallet: WalletData, onSuccess?: () => void) => {
    toast("Delete Wallet", {
      description: `Are you sure you want to delete "${wallet.title}"? This action cannot be undone.`,
      action: {
        label: "Delete",
        onClick: () => {
          deleteWalletMutation.mutate(wallet.id, {
            onSuccess: () => {
              onSuccess?.();
            },
          });
        },
      },
      cancel: {
        label: "Cancel",
        onClick: () => {},
      },
    });
  };

  return { confirmDelete, isDeleting: deleteWalletMutation.isPending };
};
