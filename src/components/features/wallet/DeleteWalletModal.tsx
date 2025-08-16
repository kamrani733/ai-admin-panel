import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDeleteWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";
import { Wallet, Network, Calendar, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { getNetworkColor } from "@/core/constants";

interface DeleteWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletData | null;
}

export const DeleteWalletModal: React.FC<DeleteWalletModalProps> = ({
  isOpen,
  onClose,
  wallet,
}) => {
  const deleteWalletMutation = useDeleteWallet();

  const isLoading = deleteWalletMutation.isPending;

  const handleDelete = async () => {
    if (!wallet) return;

    deleteWalletMutation.mutate(wallet.id, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  if (!wallet) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full sm:w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <AlertTriangle className="w-5 h-5" />
            Delete Wallet
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-6">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-200 text-sm">
              Are you sure you want to delete this wallet? This action cannot be
              undone and all associated data will be permanently removed.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {wallet.title}
                </h3>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getNetworkColor(
                    wallet.network
                  )}`}
                >
                  <Network className="w-3 h-3 mr-1" />
                  {wallet.network.charAt(0).toUpperCase() +
                    wallet.network.slice(1)}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Main Address
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-mono bg-white dark:bg-gray-800 p-2 rounded border mt-1">
                  {wallet.mainAddress}
                </p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Network
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {wallet.network.charAt(0).toUpperCase() +
                    wallet.network.slice(1)}
                </p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Created Date
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {format(new Date(wallet.createdAt), "PPP")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleDelete}
            loading={isLoading}
            className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
          >
            Delete Wallet
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteWalletModal;
